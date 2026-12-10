import { createRoot } from 'react-dom/client'
import { useEffect, useRef, useState } from 'react'
import { Check } from 'lucide-react'
import '@fontsource-variable/cormorant-garamond/wght.css'
import '@fontsource-variable/dm-sans/wght.css'
import { Catalog, FilterFields, emptyFilters, resultsFor } from './Catalog'
import { Categories, Contact, EditorialSections, Footer, Hero } from './Editorial'
import { Header, NavLinks } from './Header'
import { CartPanel, Detail, FavoritesPanel, SearchPanel } from './Panels'
import { type Category, type Product, type Variant } from './products'
import { useShop } from './shop'
import { Modal } from './ui'
import './styles.css'

type Panel = 'menu' | 'search' | 'cart' | 'favorites' | 'filters' | 'info'

function App() {
  const shop = useShop()
  const [panel, setPanel] = useState<Panel | null>(null)
  const [product, setProduct] = useState<Product | null>(null)
  const [policy, setPolicy] = useState({ title: '', description: '' })
  const [filters, setFilters] = useState(emptyFilters)
  const [catalogActive, setCatalogActive] = useState(false)
  const [message, setMessage] = useState('')
  const toastTimeout = useRef<number>(undefined)
  const overlayOpen = Boolean(panel || product)

  useEffect(() => {
    document.documentElement.classList.toggle('overlay-open', overlayOpen)
    return () => document.documentElement.classList.remove('overlay-open')
  }, [overlayOpen])

  useEffect(() => () => window.clearTimeout(toastTimeout.current), [])

  function notice(value: string) {
    window.clearTimeout(toastTimeout.current)
    setMessage(value)
    toastTimeout.current = window.setTimeout(() => setMessage(''), 3200)
  }

  function browse(category?: Category, finish = '', query = '') {
    setCatalogActive(true)
    setFilters({ ...emptyFilters, category: category ?? '', finish, query })
    setPanel(null)
    requestAnimationFrame(() => {
      const title = document.getElementById('catalog-title')
      if (title) {
        title.tabIndex = -1
        title.focus({ preventScroll: true })
      }
      document.getElementById('catalogo')?.scrollIntoView({ block: 'start' })
    })
  }

  function add(item: Product, variant: Variant, quantity: number) {
    if (!shop.setQuantity(item, variant, shop.quantity(item, variant) + quantity)) {
      notice('Alcanzaste el stock disponible de esta variante.')
      return
    }
    if (!shop.count) setPanel('cart')
    else notice(`${item.name} se agregó a tu bolsa.`)
  }

  function quickAdd(item: Product) {
    if (item.variants.length > 1) setProduct(item)
    else add(item, item.variants[0], 1)
  }

  function openPolicy(title: string, description: string) {
    setPolicy({ title, description })
    setPanel('info')
  }

  const closePanel = () => setPanel(null)
  const actions = { shop, detail: setProduct, quickAdd }
  const title = panel ? { menu: 'Menú', search: 'Buscar joyas', cart: 'Tu bolsa', favorites: 'Tus favoritos', filters: 'Filtros', info: policy.title }[panel] : ''

  const cartModal = panel === 'cart' && <Modal key="cart" title={title} onClose={closePanel}>
    <CartPanel shop={shop} close={closePanel} browse={() => { setProduct(null); browse() }} notice={notice} />
    <p className={message ? 'toast in-modal' : 'visually-hidden'} role="status">{message}</p>
  </Modal>

  return <>
    <a className="skip-link" href="#contenido">Saltar al contenido</a>
    <Header navigate={browse} open={setPanel} count={shop.count} favorites={shop.favorites.length} />
    <main id="contenido">
      <Hero explore={() => browse()} />
      <Categories navigate={browse} />
      <Catalog filters={filters} change={setFilters} active={catalogActive} showAll={() => browse()} showFilters={() => setPanel('filters')} actions={actions} />
      <EditorialSections navigate={browse} actions={actions} />
      <Contact openPolicy={openPolicy} />
    </main>
    <Footer navigate={browse} openPolicy={openPolicy} />
    {panel && panel !== 'cart' && <Modal key={panel} title={title} kind={panel === 'menu' ? 'left' : 'drawer'} onClose={closePanel}>
      {panel === 'menu' && <nav className="drawer-nav panel-content" aria-label="Navegación móvil"><NavLinks navigate={browse} close={closePanel} /></nav>}
      {panel === 'search' && <SearchPanel actions={actions} showAll={query => browse(undefined, '', query)} />}
      {panel === 'favorites' && <FavoritesPanel actions={actions} browse={() => browse()} />}
      {panel === 'filters' && <div className="panel-content mobile-filters">
        <FilterFields filters={filters} change={setFilters} clear={() => setFilters(emptyFilters)} />
        <button className="button button-dark" onClick={closePanel}>Ver resultados ({resultsFor(filters).length})</button>
      </div>}
      {panel === 'info' && <p className="panel-content">{policy.description}</p>}
      {!product && <p className={message ? 'toast in-modal' : 'visually-hidden'} role="status">{message}</p>}
    </Modal>}
    {product && <Detail key={product.id} product={product} actions={actions} add={add} message={message} close={() => setProduct(null)} />}
    {cartModal}
    {!product && !panel && <p className={message ? 'toast' : 'visually-hidden'} role="status">{message && <><Check size={17} />{message}</>}</p>}
  </>
}

createRoot(document.getElementById('root')!).render(<App />)
