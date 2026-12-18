import axe from 'axe-core'
import { expect, test } from '@playwright/test'

const modelGrid = page => page.getByRole('list', { name: 'Modelos da coleção' })
const openSelection = page => page.getByRole('button', { name: /^Minha seleção/ })
const contact = page => page.getByRole('navigation', { name: 'Navegação principal' }).getByRole('link', { name: 'Contato' })

test('filtra, seleciona dois modelos e prepara o pedido no WhatsApp', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'Ver bordados' }).click()
  await expect(page).toHaveURL(/\/catalogo\?acabamento=bordados$/)
  await expect(modelGrid(page).getByRole('listitem')).toHaveCount(7)
  await page.getByRole('button', { name: 'Selecionar Short Corações Rubi' }).click()
  await page.getByRole('link', { name: 'Lisos' }).click()
  await expect(modelGrid(page).getByRole('listitem')).toHaveCount(5)
  await page.getByRole('button', { name: 'Selecionar Short Azul Claro' }).click()

  await page.reload()
  await expect(page.getByRole('button', { name: 'Remover Short Azul Claro' })).toBeVisible()
  await openSelection(page).click()
  const dialog = page.getByRole('dialog', { name: 'Minha seleção' })
  await expect(dialog.getByRole('listitem')).toHaveCount(2)
  const send = dialog.getByRole('link', { name: 'Enviar seleção pelo WhatsApp' })
  const url = new URL(await send.getAttribute('href'))
  expect(url.origin).toBe('https://wa.me')
  expect(url.pathname).toBe('/5581997965045')
  expect(url.searchParams.get('text')).toMatch(/AJ-01 \| Short Corações Rubi\n- AJ-04 \| Short Azul Claro/)
  expect(url.searchParams.get('text')).toContain('disponibilidade, a grade e as condições de atacado')

  await page.context().route('https://wa.me/**', route => route.fulfill({ body: 'Destino de teste', contentType: 'text/plain' }))
  const [popup] = await Promise.all([page.waitForEvent('popup'), send.click()])
  await expect(popup).toHaveURL(url.href)
})

test('navega por teclado, mantém o foco no painel e restaura o foco ao fechar', async ({ page }) => {
  await page.goto('/')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Pular para o conteúdo' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('main')).toBeFocused()
  await page.getByRole('link', { name: 'Explorar catálogo', exact: true }).click()
  await page.getByRole('button', { name: 'Selecionar Short Corações Rubi' }).click()
  await page.getByRole('button', { name: 'Selecionar Short Corações Pérola' }).click()

  const trigger = openSelection(page)
  await trigger.focus()
  await page.keyboard.press('Enter')
  const dialog = page.getByRole('dialog', { name: 'Minha seleção' })
  const close = dialog.getByRole('button', { name: 'Fechar seleção' })
  await expect(close).toBeFocused()
  expect(await dialog.evaluate(element => getComputedStyle(element).transitionDuration)).toBe('0s')

  await page.keyboard.press('Tab')
  await expect(dialog.getByRole('button', { name: 'Remover Short Corações Rubi' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(dialog.getByRole('button', { name: 'Remover Short Corações Pérola' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(dialog.getByText('Sua seleção está vazia.')).toBeVisible()
  await expect(close).toBeFocused()
  await expect(dialog.getByRole('link', { name: 'Enviar seleção pelo WhatsApp' })).toHaveCount(0)
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
})

test('abre Sobre e envia o contato geral ao número configurado', async ({ page }) => {
  await page.goto('/')
  const mainNav = page.getByRole('navigation', { name: 'Navegação principal' })
  await mainNav.getByRole('link', { name: 'Sobre' }).click()
  await expect(page).toHaveURL(/\/sobre$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Feito para sairdo básico\./)
  await expect(page.getByRole('main')).toBeFocused()
  const url = new URL(await contact(page).getAttribute('href'))
  expect(url.pathname).toBe('/5581997965045')
  expect(url.searchParams.get('text')).toContain('jeans feminino no atacado')
  await expect(page.getByRole('link', { name: 'Falar no WhatsApp' })).toHaveAttribute('href', url.href)
})

test('o histórico restaura os filtros e valores desconhecidos mostram o catálogo', async ({ page }) => {
  await page.goto('/catalogo?acabamento=desconhecido')
  await expect(modelGrid(page).getByRole('listitem')).toHaveCount(12)
  await page.getByRole('link', { name: 'Bordados', exact: true }).click()
  await page.getByRole('link', { name: 'Lisos', exact: true }).click()
  await page.goBack()
  await expect(page.getByRole('link', { name: 'Bordados', exact: true })).toHaveAttribute('aria-current', 'true')
  await expect(modelGrid(page).getByRole('listitem')).toHaveCount(7)
})

test('usa memória quando o armazenamento local está inacessível', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() { throw new DOMException('Storage unavailable', 'SecurityError') },
    })
  })
  await page.goto('/catalogo')
  await page.getByRole('button', { name: 'Selecionar Short Corações Rubi' }).click()
  await expect(openSelection(page)).toHaveAccessibleName('Minha seleção 1 modelo')
  await page.getByRole('navigation', { name: 'Navegação principal' }).getByRole('link', { name: 'Sobre' }).click()
  await expect(openSelection(page)).toHaveAccessibleName('Minha seleção 1 modelo')
})

for (const width of [320, 390, 640, 768, 1024, 1440]) {
  test(`adapta as três páginas a ${width}px e carrega as fotos`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    for (const route of ['/', '/catalogo', '/sobre']) {
      await page.goto(route)
      await page.evaluate(() => document.fonts.ready)
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
      const images = page.getByRole('main').locator('img')
      for (const image of await images.all()) {
        await image.evaluate(element => { element.loading = 'eager' })
        await expect.poll(() => image.evaluate(element => element.complete && element.naturalWidth > 0)).toBe(true)
      }
    }
    expect(errors).toEqual([])
  })
}

test('respeita movimento reduzido ao abrir a seleção pelo toque ou ponteiro', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/catalogo')
  await openSelection(page).click()
  const dialog = page.getByRole('dialog', { name: 'Minha seleção' })
  await expect(dialog).toBeVisible()
  expect(await dialog.evaluate(element => getComputedStyle(element).transitionDuration)).toBe('0s')
})

for (const width of [390, 1440]) {
  test(`passa no axe nas três páginas e na seleção a ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    async function audit() {
      await page.evaluate(() => document.fonts.ready)
      await page.addScriptTag({ content: axe.source })
      const violations = await page.evaluate(async () => {
        const result = await window.axe.run({ runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] } })
        return result.violations.map(({ id, nodes }) => ({ id, nodes: nodes.map(node => node.target) }))
      })
      expect(violations).toEqual([])
    }
    for (const route of ['/', '/catalogo', '/sobre']) {
      await page.goto(route)
      await audit()
    }
    await page.goto('/catalogo')
    await page.getByRole('button', { name: 'Selecionar Short Corações Rubi' }).click()
    await openSelection(page).click()
    await audit()
  })
}
