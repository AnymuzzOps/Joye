import { ArrowDown, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { useRef } from 'react'
import { ProductGrid, type ProductActions } from './Catalog'
import { brand, brandName, whatsappUrl } from './config'
import { Wordmark, type Navigation } from './Header'
import { categories, photoUrl, products } from './products'
import { Photo } from './ui'

export function Hero({ explore }: { explore: () => void }) {
  return <section id="inicio" className="hero" aria-labelledby="hero-title">
    <picture>
      <source media="(max-width: 700px)" srcSet={photoUrl('hero-mobile')} />
      <img src={photoUrl('hero')} alt="Modelo con collares delicados y anillo dorado sobre seda marfil" fetchPriority="high" width="1536" height="1024" />
    </picture>
    <div className="hero-content shell">
      <h1 id="hero-title">Detalles que<br />cuentan historias<span>.</span></h1>
      <p>Joyas que acompañan tu esencia, tus momentos y tu manera de brillar.</p>
      <div className="hero-buttons">
        <a className="button button-light" href="#colecciones">Descubrir colección <ArrowUpRight /></a>
        <button className="hero-link" onClick={explore}>Explorar joyas <ArrowDown /></button>
      </div>
    </div>
  </section>
}

export function Categories({ navigate }: { navigate: Navigation }) {
  const track = useRef<HTMLDivElement>(null)
  const slide = (direction: number) => track.current?.scrollBy({ left: direction * (track.current.firstElementChild?.clientWidth ?? 160), behavior: 'auto' })
  return <section className="section shell categories" aria-labelledby="categories-title">
    <div className="section-head">
      <h2 id="categories-title">Encuentra tu próxima joya</h2>
      <div className="category-arrows">
        <button className="icon-button" aria-label="Categorías anteriores" onClick={() => slide(-1)}><ChevronLeft /></button>
        <button className="icon-button" aria-label="Siguientes categorías" onClick={() => slide(1)}><ChevronRight /></button>
      </div>
    </div>
    <div className="category-track" ref={track}>
      {categories.map(({ name, image }) => <button key={name} className="category-tile" onClick={() => navigate(name)}>
        <span className="category-image"><Photo name={image} alt="" /></span><span className="category-title">{name}<ArrowUpRight /></span>
      </button>)}
    </div>
  </section>
}

export function EditorialSections({ navigate, actions }: { navigate: Navigation; actions: ProductActions }) {
  return <>
    <section id="colecciones" className="shell campaign section">
      <Photo name="editorial-portrait" alt="Modelo con un aro escultórico dorado" width={768} height={512} />
      <div><p>Nueva colección</p><h2>Pequeños detalles,<br />grandes momentos.</h2><a className="text-button link-arrow" href="#novedades">Descubrir colección <ArrowRight /></a></div>
    </section>
    <section id="novedades" className="shell section">
      <div className="section-head"><h2>Novedades</h2></div>
      <ProductGrid items={products.filter(product => product.newest)} {...actions} />
    </section>
    <section className="section shell">
      <div className="section-head"><h2>Una joya para cada versión de ti.</h2></div>
      <div className="finish-grid">
        {([['Dorado', 'editorial-gold', 'Colección dorada'], ['Plateado', 'editorial-silver', 'Colección plateada']] as const).map(([finish, image, label]) => <button key={finish} onClick={() => navigate(undefined, finish)}>
          <Photo name={image} alt="" width={768} height={512} /><span>{label}<ArrowUpRight /></span>
        </button>)}
      </div>
    </section>
    <section className="shell gifts section">
      <div><h2>Regala algo<br />que permanezca.</h2><button className="text-button link-arrow" onClick={() => navigate('Regalos')}>Encontrar un regalo <ArrowRight /></button></div>
      <Photo name="editorial-gift" alt="Anillo dorado en un estuche marfil sobre seda" width={768} height={512} />
    </section>
    <section id="cuidados" className="shell section care">
      <h2>Cuida tus joyas</h2><p>Límpialas con un paño suave, guárdalas por separado y evita el contacto directo con perfumes, cremas y humedad.</p>
    </section>
    <section className="shell section">
      <div className="section-head"><h2>Galería editorial</h2><span>Imágenes ilustrativas</span></div>
      <div className="editorial-gallery">
        <Photo name="galeria-1" alt="Detalle de joyas doradas sobre tela marfil" />
        <Photo name="galeria-2" alt="Detalle de joyas sobre piel con luz cálida" />
        <Photo name="galeria-3" alt="Detalle de perlas y metal pulido" />
      </div>
    </section>
  </>
}

export function Contact({ openPolicy }: { openPolicy: (title: string, description: string) => void }) {
  const pending = (name: string) => () => openPolicy(name, 'Este canal de contacto está pendiente de configuración.')
  return <section id="contacto" className="contact section">
    <div className="shell">
      <h2>Contacto</h2>
      <p>Consultas sobre joyas, disponibilidad y pedidos.</p>
      <div className="contact-links">
        {brand.email && <a className="text-button" href={`mailto:${brand.email}`}>Correo electrónico</a>}
        {brand.instagram ? <a className="text-button" href={brand.instagram}>Instagram</a> : <button className="text-button" onClick={pending('Instagram')}>Instagram</button>}
        {whatsappUrl ? <a className="text-button" href={whatsappUrl}>WhatsApp</a> : <button className="text-button" onClick={pending('WhatsApp')}>WhatsApp</button>}
      </div>
    </div>
  </section>
}

export function Footer({ navigate, openPolicy }: { navigate: Navigation; openPolicy: (title: string, description: string) => void }) {
  return <footer className="footer">
    <div className="shell">
      <div className="footer-grid">
        <div><Wordmark /><p>Catálogo e imágenes ilustrativos.</p></div>
        <nav aria-label="Categorías de joyería"><h3>Joyas</h3>{categories.map(({ name }) => <button key={name} onClick={() => navigate(name)}>{name}</button>)}</nav>
        <nav aria-label="Información de la tienda"><h3>Información</h3>
          {Object.entries(brand.conditions).map(([title, description]) => <button key={title} onClick={() => openPolicy(title, description)}>{title}</button>)}
        </nav>
        <nav aria-label="Contacto"><h3>Contacto</h3><a href="#contacto">Contacto</a>
          {brand.instagram ? <a href={brand.instagram}>Instagram</a> : <button onClick={() => openPolicy('Instagram', 'Perfil pendiente de configuración.')}>Instagram</button>}
          {whatsappUrl ? <a href={whatsappUrl}>WhatsApp</a> : <button onClick={() => openPolicy('WhatsApp', 'Número pendiente de configuración.')}>WhatsApp</button>}
        </nav>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} {brandName}. Derechos reservados.</span><span>Desarrollado por <a href={brand.developer.instagram}>{brand.developer.name}</a></span></div>
    </div>
  </footer>
}
