import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, MessageCircle, Plus, ShoppingBag, X } from 'lucide-react'
import { Link, NavLink, Route, Routes, useLocation, useSearchParams } from 'react-router-dom'
import { products, whatsappLink } from './catalog.js'
import heroImage from './assets/vitrine.webp'
import heroMobile from './assets/vitrine-mobile.webp'
import heroDetail from './assets/bordado-detalhe.webp'
import aboutImage from './assets/sobre-detalhe.webp'

const selectionKey = 'amajaton-selecao-v1'
const filters = [
  { label: 'Todos', value: '' },
  { label: 'Bordados', value: 'bordados' },
  { label: 'Lisos', value: 'lisos' },
]

function readSelection() {
  try {
    const saved = JSON.parse(localStorage.getItem(selectionKey))
    return Array.isArray(saved)
      ? [...new Set(saved)].filter(id => products.some(product => product.id === id))
      : []
  } catch {
    return []
  }
}

function Flower({ className = '' }) {
  return <span className={`flower ${className}`} aria-hidden="true"><i /><i /><i /><i /></span>
}

function Wordmark() {
  return (
    <Link className="wordmark" to="/" aria-label="Amajaton, início" translate="no">
      <Flower />
      <span>amajaton</span>
    </Link>
  )
}

function WhatsAppLink({ children, className, selection }) {
  return (
    <a className={className} href={whatsappLink(selection)} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

function Header({ count, openSelection }) {
  return (
    <header className="site-header">
      <div className="announcement"><Flower /> Jeans feminino no atacado <Flower /></div>
      <div className="shell header-inner">
        <Wordmark />
        <nav className="main-nav" aria-label="Navegação principal">
          <NavLink to="/" end>Início</NavLink>
          <NavLink to="/catalogo">Catálogo</NavLink>
          <NavLink to="/sobre">Sobre</NavLink>
          <WhatsAppLink>Contato <ArrowUpRight size={13} aria-hidden="true" /></WhatsAppLink>
        </nav>
        <button className="selection-trigger" type="button" onClick={openSelection} aria-haspopup="dialog">
          <ShoppingBag size={18} strokeWidth={1.8} aria-hidden="true" />
          <span className="selection-label">Minha seleção</span>{' '}
          <span className="selection-count">{count}</span>{' '}
          <span className="sr-only">{count === 1 ? 'modelo' : 'modelos'}</span>
        </button>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero">
      <div className="shell hero-inner">
        <div className="hero-copy">
          <p className="hero-caption">Da fábrica para a sua loja</p>
          <h1>Jeans com<br />atitude.</h1>
          <p className="hero-description">
            Shorts em jeans feminino, dos bordados divertidos aos lisos. Escolha seu mix e peça no atacado.
          </p>
          <div className="hero-actions">
            <Link to="/catalogo" className="button button-primary">
              Explorar catálogo <ArrowUpRight size={20} aria-hidden="true" />
            </Link>
            <a className="text-action" href="#colecao" onClick={event => {
              event.preventDefault()
              const collectionHeading = document.getElementById('colecao')
              collectionHeading?.focus()
              collectionHeading?.scrollIntoView({ block: 'start' })
            }}>Ver destaques <ArrowDown size={17} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="hero-art">
          <span className="seam-orbit" aria-hidden="true" />
          <figure className="hero-look">
            <picture>
              <source media="(max-width: 600px)" srcSet={heroMobile} />
              <img src={heroImage} width="610" height="1008" alt="Look Amajaton com camiseta branca e short jeans escuro bordado com pequenos corações" fetchPriority="high" />
            </picture>
          </figure>
          <Link className="hero-detail" to="/catalogo?acabamento=bordados">
            <img src={heroDetail} width="476" height="575" alt="Detalhe de um short jeans com folhas bordadas em linha clara" />
            <span>Ver bordados <ArrowUpRight size={16} aria-hidden="true" /></span>
          </Link>
          <Flower className="hero-flower" />
        </div>
      </div>
    </section>
  )
}

function OrderSteps() {
  return (
    <div className="order-steps">
      <ol className="shell">
        <li><span>1</span> Escolha os modelos</li>
        <li><span>2</span> Revise sua seleção</li>
        <li><span>3</span> Envie pelo WhatsApp</li>
      </ol>
    </div>
  )
}

function ProductGrid({ items, selectedIds, toggle }) {
  return (
    <ul className="product-grid" aria-label="Modelos da coleção">
      {items.map(product => {
        const selected = selectedIds.includes(product.id)
        return (
          <li key={product.id} className="product">
            <div className="product-photo">
              <img src={product.image} width="576" height="714" alt={product.alt} loading="lazy" decoding="async" />
              <span className={`product-tag ${product.kind === 'lisos' ? 'product-tag-plain' : ''}`}>
                {product.kind === 'bordados' ? 'Bordado' : 'Liso'}
              </span>
            </div>
            <div className="product-info">
              <p className="product-meta">{product.wash} <span aria-hidden="true">·</span> {product.id}</p>
              <h3>{product.name}</h3>
              <button className={`product-button ${selected ? 'is-selected' : ''}`} type="button"
                onClick={() => toggle(product)} aria-label={`${selected ? 'Remover' : 'Selecionar'} ${product.name}`}>
                {selected ? 'Remover' : 'Selecionar'}
                {selected ? <Check size={17} aria-hidden="true" /> : <Plus size={17} aria-hidden="true" />}
              </button>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

function AboutPanel({ standalone = false }) {
  const Heading = standalone ? 'h1' : 'h2'
  return (
    <section className={`about-panel ${standalone ? 'about-standalone' : ''}`}>
      <div className="shell about-inner">
        <div className="about-photo">
          <img src={aboutImage} width="800" height="1089" alt="Short grafite com corações bordados e fivela dourada, ao lado de outras peças em jeans" loading={standalone ? 'eager' : 'lazy'} decoding="async" />
        </div>
        <div className="about-copy">
          <Heading>Feito para sair<br />do básico.</Heading>
          <p>
            Somos a <strong translate="no">Amajaton</strong>, fábrica de jeans feminino para o atacado.
            Nossa coleção combina bordados divertidos com modelos lisos para compor o mix da sua loja.
          </p>
          {standalone ? (
            <p>Escolha os modelos no catálogo e fale com a gente pelo WhatsApp para consultar a grade, a disponibilidade e as condições de atacado.</p>
          ) : (
            <Link to="/sobre" className="text-action">Conhecer a Amajaton <ArrowUpRight size={17} aria-hidden="true" /></Link>
          )}
          {standalone && (
            <Link to="/catalogo" className="button button-primary">Explorar catálogo <ArrowUpRight size={19} aria-hidden="true" /></Link>
          )}
        </div>
      </div>
    </section>
  )
}

function HomePage({ selectedIds, toggle }) {
  return (
    <>
      <Hero />
      <OrderSteps />
      <section className="shell collection">
        <div className="collection-heading">
          <div>
            <h2 id="colecao" tabIndex={-1}>A coleção</h2>
            <p>Do bordado ao liso, escolha as peças para o seu mix.</p>
          </div>
          <Link to="/catalogo" className="button button-outline">Ver catálogo completo <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
        <ProductGrid items={products.slice(0, 4)} selectedIds={selectedIds} toggle={toggle} />
      </section>
      <AboutPanel />
    </>
  )
}

function CatalogPage({ selectedIds, toggle }) {
  const [params] = useSearchParams()
  const value = params.get('acabamento')
  const current = filters.find(filter => filter.value === value) ?? filters[0]
  const items = current.value ? products.filter(product => product.kind === current.value) : products

  return (
    <>
      <section className="catalog-intro">
        <div className="shell catalog-intro-inner">
          <div>
            <h1>Catálogo</h1>
            <p>Escolha seus modelos e envie a seleção para consultar seu pedido no atacado.</p>
          </div>
          <Flower className="catalog-flower" />
        </div>
      </section>
      <section className="shell catalog-content" aria-labelledby="catalog-models">
        <div className="catalog-controls">
          <div>
            <h2 id="catalog-models">Modelos</h2>
            <nav className="filter-list" aria-label="Filtrar por acabamento">
              {filters.map(filter => (
                <Link key={filter.label} to={filter.value ? `?acabamento=${filter.value}` : '/catalogo'}
                  aria-current={filter.value === current.value ? 'true' : undefined}>
                  {filter.label}
                </Link>
              ))}
            </nav>
          </div>
          <p className="result-count" role="status">{items.length} modelos</p>
        </div>
        <ProductGrid items={items} selectedIds={selectedIds} toggle={toggle} />
      </section>
    </>
  )
}

function NotFoundPage() {
  return (
    <section className="shell missing-page">
      <h1>Página não encontrada</h1>
      <Link className="button button-primary" to="/">Voltar ao início <ArrowRight size={19} aria-hidden="true" /></Link>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer-main">
        <div>
          <h2>Vamos falar de jeans?</h2>
          <p>Consulte grade, disponibilidade e condições de atacado.</p>
        </div>
        <WhatsAppLink className="button button-lime"><MessageCircle size={20} aria-hidden="true" /> Falar no WhatsApp <ArrowUpRight size={18} aria-hidden="true" /></WhatsAppLink>
      </div>
      <div className="shell footer-bottom">
        <Wordmark />
        <p>Jeans feminino no atacado</p>
        <nav aria-label="Links do rodapé">
          <Link to="/catalogo">Catálogo</Link>
          <Link to="/sobre">Sobre</Link>
          <WhatsAppLink>Contato <ArrowUpRight size={14} aria-hidden="true" /></WhatsAppLink>
        </nav>
      </div>
    </footer>
  )
}

function SelectionDialog({ dialogRef, selection, toggle }) {
  const nextFocus = useRef(null)
  useLayoutEffect(() => {
    if (nextFocus.current === null) return
    const buttons = dialogRef.current.querySelectorAll('.remove-model')
    const target = buttons[Math.min(nextFocus.current, buttons.length - 1)] ?? dialogRef.current.querySelector('.dialog-close')
    target?.focus()
    nextFocus.current = null
  }, [dialogRef, selection])

  return (
    <dialog className="selection-dialog" ref={dialogRef} aria-labelledby="selection-heading"
      onClick={event => {
        if (event.target === event.currentTarget) event.currentTarget.close()
      }}>
      <div className="selection-panel">
        <div className="selection-header">
          <div>
            <h2 id="selection-heading">Minha seleção</h2>
            <p>{selection.length} {selection.length === 1 ? 'modelo selecionado' : 'modelos selecionados'}</p>
          </div>
          <button type="button" className="icon-button dialog-close" aria-label="Fechar seleção"
            onClick={() => dialogRef.current.close()}>
            <X size={24} aria-hidden="true" />
          </button>
        </div>
        {selection.length ? (
          <ul className="selection-list" aria-label="Modelos selecionados">
            {selection.map((product, index) => (
              <li key={product.id}>
                <img src={product.image} width="62" height="76" alt="" />
                <div><strong>{product.name}</strong><span>{product.id} · {product.wash}</span></div>
                <button type="button" className="icon-button remove-model" aria-label={`Remover ${product.name}`}
                  onClick={() => {
                    nextFocus.current = index
                    toggle(product)
                  }}>
                  <X size={20} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="selection-empty">
            <ShoppingBag size={35} strokeWidth={1.35} aria-hidden="true" />
            <p>Sua seleção está vazia.</p>
            <Link className="text-action" to="/catalogo" onClick={() => dialogRef.current.close()}>
              Explorar catálogo <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
        )}
        {selection.length > 0 && (
          <div className="selection-footer">
            <p>Revise os modelos e consulte a grade e as condições pelo WhatsApp.</p>
            <WhatsAppLink className="button button-primary" selection={selection}>
              <MessageCircle size={20} aria-hidden="true" /> Enviar seleção pelo WhatsApp <ArrowUpRight size={17} aria-hidden="true" />
            </WhatsAppLink>
          </div>
        )}
        <p className="sr-only" role="status">{selection.length} {selection.length === 1 ? 'modelo na seleção' : 'modelos na seleção'}</p>
      </div>
    </dialog>
  )
}

const pageTitles = {
  '/': 'Amajaton | Jeans feminino no atacado',
  '/catalogo': 'Catálogo | Amajaton',
  '/sobre': 'Sobre | Amajaton',
}

export function App() {
  const [selectedIds, setSelectedIds] = useState(readSelection)
  const [notice, setNotice] = useState('')
  const dialogRef = useRef(null)
  const mainRef = useRef(null)
  const previousPath = useRef(null)
  const { pathname } = useLocation()
  const selection = selectedIds.map(id => products.find(product => product.id === id))

  useLayoutEffect(() => {
    document.title = pageTitles[pathname] ?? 'Página não encontrada | Amajaton'
    if (previousPath.current !== null && previousPath.current !== pathname) {
      mainRef.current.focus({ preventScroll: true })
      window.scrollTo(0, 0)
    }
    previousPath.current = pathname
  }, [pathname])

  useEffect(() => {
    try {
      localStorage.setItem(selectionKey, JSON.stringify(selectedIds))
    } catch {
      // The selection stays usable in memory when browser storage is unavailable.
    }
  }, [selectedIds])

  function toggle(product) {
    const wasSelected = selectedIds.includes(product.id)
    setSelectedIds(ids => ids.includes(product.id) ? ids.filter(id => id !== product.id) : [...ids, product.id])
    setNotice(`${product.name} ${wasSelected ? 'removido da seleção' : 'adicionado à seleção'}.`)
  }

  function openSelection(event) {
    const dialog = dialogRef.current
    dialog.dataset.keyboard = String(event.detail === 0)
    dialog.showModal()
    dialog.querySelector('.dialog-close')?.focus()
  }

  function skipToContent(event) {
    event.preventDefault()
    mainRef.current.focus()
    mainRef.current.scrollIntoView({ block: 'start' })
  }

  return (
    <>
      <a className="skip-link" href="#conteudo" onClick={skipToContent}>Pular para o conteúdo</a>
      <Header count={selection.length} openSelection={openSelection} />
      <main id="conteudo" tabIndex={-1} ref={mainRef}>
        <Routes>
          <Route path="/" element={<HomePage selectedIds={selectedIds} toggle={toggle} />} />
          <Route path="/catalogo" element={<CatalogPage selectedIds={selectedIds} toggle={toggle} />} />
          <Route path="/sobre" element={<><AboutPanel standalone /><OrderSteps /></>} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <p className="sr-only" role="status">{notice}</p>
      <SelectionDialog dialogRef={dialogRef} selection={selection} toggle={toggle} />
    </>
  )
}
