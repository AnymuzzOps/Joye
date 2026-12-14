export const brand = {
  name: 'AURÉA',
  descriptor: 'Joyería',
  announcement: 'Catálogo de demostración · Precios en CLP',
  whatsapp: '',
  instagram: '',
  email: '',
  conditions: {
    'Preguntas frecuentes': 'Esta es una tienda de demostración. Puedes preparar una solicitud de pedido desde la bolsa.',
    'Envíos': 'Cobertura, plazos, tarifas y modalidades de despacho pendientes de configuración.',
    'Cambios y devoluciones': 'Plazos y condiciones comerciales pendientes de configuración.',
    'Política de privacidad': 'La bolsa y los favoritos se guardan en este navegador. La política comercial está pendiente de configuración.',
  },
  developer: { name: 'IA.BCM', instagram: 'https://www.instagram.com/ia.bcm' },
}

export const brandName = [brand.name, brand.descriptor].join(' ')
export const whatsappUrl = /^\+?[1-9]\d{7,14}$/.test(brand.whatsapp)
  ? `https://wa.me/${brand.whatsapp.replace('+', '')}`
  : ''
