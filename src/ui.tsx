import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { Heart, X } from 'lucide-react'
import { photoUrl, type Product } from './products'

export function Photo({ name, alt, className, width = 600, height = 600 }: {
  name: string; alt: string; className?: string; width?: number; height?: number
}) {
  return <img className={className} src={photoUrl(name)} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
}

export function Modal({ title, kind = 'drawer', onClose, children }: {
  title: string; kind?: 'drawer' | 'left' | 'detail' | 'zoom'; onClose: () => void; children: ReactNode
}) {
  const node = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const dialog = node.current!
    const focus = document.activeElement instanceof HTMLElement ? document.activeElement : null
    dialog.showModal()
    return () => {
      dialog.close()
      if (focus?.isConnected) focus.focus({ preventScroll: true })
    }
  }, [])

  return <dialog ref={node} className={`modal modal-${kind}`} aria-label={title}
    onCancel={event => { event.preventDefault(); event.stopPropagation(); onClose() }}
    onClick={event => { if (event.target === event.currentTarget) onClose() }}>
    <div className="modal-inner">
      <div className="modal-header">
        <h2>{title}</h2>
        <button className="icon-button" aria-label={`Cerrar ${title.toLowerCase()}`} onClick={onClose}><X /></button>
      </div>
      {children}
    </div>
  </dialog>
}

export function FavoriteButton({ product, active, toggle }: { product: Product; active: boolean; toggle: () => void }) {
  return <button type="button" className="icon-button favorite" aria-pressed={active}
    aria-label={`${active ? 'Quitar de favoritos' : 'Añadir a favoritos'}: ${product.name}`} onClick={toggle}>
    <Heart fill={active ? 'currentColor' : 'none'} />
  </button>
}
