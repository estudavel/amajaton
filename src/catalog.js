import coracoesRubi from './assets/coracoes-rubi.webp'
import coracoesPerola from './assets/coracoes-perola.webp'
import folhagem from './assets/folhagem.webp'
import cintoJeans from './assets/cinto-jeans.webp'
import coracoesContorno from './assets/coracoes-contorno.webp'
import estrelasGrafite from './assets/estrelas-grafite.webp'
import morangos from './assets/morangos.webp'
import coracoesIndigo from './assets/coracoes-indigo.webp'
import cintoPreto from './assets/cinto-preto.webp'
import cintoIndigo from './assets/cinto-indigo.webp'
import cordaoClaro from './assets/cordao-claro.webp'
import grafiteLiso from './assets/grafite-liso.webp'

export const products = [
  { id: 'AJ-01', name: 'Short Corações Rubi', kind: 'bordados', wash: 'Jeans claro', image: coracoesRubi, alt: 'Short azul claro com corações vermelhos e fivela de coração' },
  { id: 'AJ-02', name: 'Short Corações Pérola', kind: 'bordados', wash: 'Jeans escuro', image: coracoesPerola, alt: 'Short azul escuro com pequenos corações claros, barra dobrada e fivela de coração' },
  { id: 'AJ-03', name: 'Short Folhagem', kind: 'bordados', wash: 'Jeans escuro', image: folhagem, alt: 'Short azul escuro deitado, com folhas bordadas em linha clara e cordão branco' },
  { id: 'AJ-04', name: 'Short Azul Claro', kind: 'lisos', wash: 'Jeans claro', image: cintoJeans, alt: 'Short azul claro liso com barra dobrada e cinto de fivela de coração' },
  { id: 'AJ-05', name: 'Short Corações Contorno', kind: 'bordados', wash: 'Preto', image: coracoesContorno, alt: 'Short preto com corações de contorno claro e fivela de coração' },
  { id: 'AJ-06', name: 'Short Estrelas Grafite', kind: 'bordados', wash: 'Grafite', image: estrelasGrafite, alt: 'Short grafite com estrelas claras e cordão branco' },
  { id: 'AJ-07', name: 'Short Morangos', kind: 'bordados', wash: 'Jeans claro', image: morangos, alt: 'Short azul claro com pequenos morangos vermelhos bordados' },
  { id: 'AJ-08', name: 'Short Corações Índigo', kind: 'bordados', wash: 'Jeans escuro', image: coracoesIndigo, alt: 'Short azul escuro com contornos de corações e barra dobrada' },
  { id: 'AJ-09', name: 'Short Preto com Cinto', kind: 'lisos', wash: 'Preto', image: cintoPreto, alt: 'Short preto liso com cinto preto e fivela de coração dourada' },
  { id: 'AJ-10', name: 'Short Índigo com Cinto', kind: 'lisos', wash: 'Jeans escuro', image: cintoIndigo, alt: 'Short jeans escuro liso com cinto e barra dobrada' },
  { id: 'AJ-11', name: 'Short Claro com Cordão', kind: 'lisos', wash: 'Jeans claro', image: cordaoClaro, alt: 'Short azul claro com cordão branco e botões dourados' },
  { id: 'AJ-12', name: 'Short Grafite Liso', kind: 'lisos', wash: 'Grafite', image: grafiteLiso, alt: 'Short grafite liso com botão dourado e costuras aparentes' },
]

const phone = '5581994877197'
const contactMessage = 'Olá, Amajaton! Gostaria de saber mais sobre o jeans feminino no atacado.'

export function whatsappLink(selection = []) {
  const models = selection.map(({ id, name }) => `- ${id} | ${name}`)
  const message = models.length
    ? [
        'Olá, Amajaton! Gostaria de consultar um pedido no atacado com estes modelos:',
        ...models,
        '',
        'Podem me informar a disponibilidade, a grade e as condições de atacado?',
      ].join('\n')
    : contactMessage

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}
