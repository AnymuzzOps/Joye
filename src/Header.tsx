import { Heart, Menu, Search, ShoppingBag } from 'lucide-react'
import { brand } from './config'
import { categories, type Category } from './products'

export type Navigation = (category?: Category, finish?: string) => void

export function NavLinks({ navigate, close }: { navigate: Navigation; close?: () => void }) {
  return <>
    <a href="#inicio" onClick={close}>Inicio</a>
    {categories.slice(0, 4).map(({ name }) => (
      <a href="#catalogo" key={name} onClick={event => { event.preventDefault(); navigate(name) }}>{name}</a>
    ))}
    <a href="#colecciones" onClick={close}>Colecciones</a>
  </>
}

export function Wordmark() {
  return <a className="wordmark" href="#inicio">
    <span>{brand.name}</span>{' '}<small>{brand.descriptor}</small>
  </a>
}

export function Header({ navigate, open, count, favorites }: {
  navigate: Navigation; open: (panel: 'menu' | 'search' | 'cart' | 'favorites') => void; count: number; favorites: number
}) {
  return <header className="site-header">
    {brand.announcement && <div className="announcement">{brand.announcement}</div>}
    <div className="masthead">
      <button className="icon-button mobile-menu" aria-label="Abrir menú" aria-haspopup="dialog" onClick={() => open('menu')}><Menu /></button>
      <Wordmark />
      <nav className="desktop-nav" aria-label="Navegación principal"><NavLinks navigate={navigate} /></nav>
      <div className="header-actions">
        <button className="icon-button" aria-label="Buscar" aria-haspopup="dialog" onClick={() => open('search')}><Search /></button>
        <button className="icon-button" aria-haspopup="dialog" onClick={() => open('favorites')}><Heart /><span className="visually-hidden">Favoritos </span><span className={favorites ? "count" : "visually-hidden"}>{favorites}</span></button>
        <button className="icon-button" aria-haspopup="dialog" onClick={() => open('cart')}><ShoppingBag /><span className="visually-hidden">Bolsa </span><span className="count">{count}</span></button>
      </div>
    </div>
  </header>
}
