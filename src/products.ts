export const categories = [
  { name: 'Aros', image: 'cat-aros' },
  { name: 'Collares', image: 'cat-collares' },
  { name: 'Anillos', image: 'cat-anillos' },
  { name: 'Pulseras', image: 'cat-pulseras' },
  { name: 'Sets de joyería', image: 'cat-sets' },
  { name: 'Regalos', image: 'cat-regalos' },
] as const

export type Category = typeof categories[number]['name']
export type Finish = 'Dorado' | 'Plateado'
export type Variant = { id: string; finish: Finish; size: string; stock: number }
type Seed = [string, Category, number, string, Finish, string, string, string, number, boolean?]

const seeds: Seed[] = [
  ['Aros Luna', 'Aros', 24990, 'Latón', 'Dorado', '24 × 17 mm', 'Aros de perfil orgánico y superficie pulida que toma la luz al moverse.', 'p01', 8],
  ['Collar Aurora', 'Collares', 32990, 'Acero inoxidable y perla', 'Dorado', '42 cm + 5 cm', 'Una perla de silueta irregular suspendida en una cadena delicada.', 'p02', 12],
  ['Anillo Celeste', 'Anillos', 27990, 'Latón', 'Dorado', 'Banda de 7 mm', 'Una banda escultural de líneas redondeadas, pensada para llevar sola o en capas.', 'p03', 9, true],
  ['Pulsera Éclat', 'Pulseras', 22990, 'Acero inoxidable y perla', 'Dorado', '16 cm + 3 cm', 'Una perla luminosa descansa sobre una cadena fina ajustable.', 'p04', 7],
  ['Aros Olivia', 'Aros', 26990, 'Latón', 'Plateado', '22 × 13 mm', 'Gotas suaves con un acabado pulido que realza su volumen.', 'p05', 6],
  ['Set Esencia', 'Sets de joyería', 52990, 'Acero inoxidable', 'Dorado', 'Collar 44 cm · aros 15 mm', 'Cadena y aros con curvas afines para llevar juntos o por separado.', 'p06', 5],
  ['Anillo Alma', 'Anillos', 29990, 'Latón', 'Plateado', 'Banda de 5 mm', 'Una banda de bordes ondulados inspirada en el movimiento del agua.', 'p07', 8, true],
  ['Pulsera Serena', 'Pulseras', 28990, 'Acero inoxidable', 'Plateado', 'Diámetro 58 mm', 'Una pulsera rígida y limpia, con una curva continua que refleja la luz.', 'p08', 0],
  ['Aros Alba', 'Aros', 19990, 'Acero inoxidable y perla', 'Dorado', '8 mm', 'Perlas pequeñas con un engaste discreto para el día a día.', 'p09', 10],
  ['Collar Venus', 'Collares', 34990, 'Acero inoxidable', 'Plateado', '43 cm + 5 cm', 'Una piedra clara enmarcada por metal pulido sobre una cadena fina.', 'p10', 4],
  ['Anillo Bruma', 'Anillos', 26990, 'Latón', 'Dorado', 'Banda de 3 mm', 'Anillo fino con un engaste redondo al ras y silueta depurada.', 'p11', 6],
  ['Pulsera Sol', 'Pulseras', 31990, 'Latón', 'Dorado', 'Apertura 28 mm', 'Brazalete abierto y pulido con curvas de inspiración escultórica.', 'p12', 4, true],
  ['Estuche Perla', 'Regalos', 48990, 'Acero inoxidable y perla', 'Dorado', 'Estuche 9 × 9 cm', 'Una selección de piezas con perlas en un estuche marfil.', 'p13', 5],
  ['Set Horizonte', 'Sets de joyería', 45990, 'Acero inoxidable', 'Plateado', 'Collar 42 cm · aros 14 mm', 'Dos piezas de acabado pulido que comparten un perfil minimalista.', 'p14', 8],
  ['Collar Oliva', 'Collares', 35990, 'Acero inoxidable', 'Dorado', '45 cm + 4 cm', 'Un colgante de tono verde oliva en una cadena estilizada.', 'p15', 5],
  ['Anillo Umbral', 'Anillos', 31990, 'Latón', 'Dorado', 'Dos bandas de 3 mm', 'Dos bandas de grosor delicado diseñadas para superponerse.', 'p16', 3],
  ['Aros Íris', 'Aros', 28990, 'Acero inoxidable', 'Dorado', '19 × 12 mm', 'Aros pequeños de contorno suave y acabado luminoso.', 'p17', 7],
  ['Collar Niebla', 'Collares', 29990, 'Acero inoxidable', 'Plateado', '41 cm + 5 cm', 'Cadena fina con un colgante plateado de forma irregular.', 'p18', 0],
  ['Pulsera Duna', 'Pulseras', 26990, 'Acero inoxidable', 'Dorado', '17 cm + 3 cm', 'Una cadena flexible que acompaña el movimiento de la muñeca.', 'p19', 6, true],
  ['Set Alba', 'Sets de joyería', 47990, 'Acero inoxidable y perla', 'Dorado', 'Collar 42 cm · aros 8 mm', 'Perlas pequeñas para combinar en un conjunto de líneas simples.', 'p20', 5],
  ['Set Mareas', 'Sets de joyería', 54990, 'Latón', 'Plateado', 'Pulsera 58 mm · aros 18 mm', 'Un par de aros con un brazalete a juego, ambos de formas curvas.', 'p21', 3],
  ['Estuche Celeste', 'Regalos', 36990, 'Latón', 'Dorado', 'Estuche 7 × 7 cm', 'Una banda dorada de silueta orgánica presentada en un estuche.', 'p22', 4],
  ['Estuche Serena', 'Regalos', 42990, 'Acero inoxidable', 'Plateado', 'Estuche 9 × 9 cm', 'Piezas plateadas de líneas suaves presentadas en un estuche marfil.', 'p23', 5],
  ['Estuche Oliva', 'Regalos', 44990, 'Acero inoxidable', 'Dorado', 'Estuche 9 × 9 cm', 'Una pieza de acento verde oliva presentada en un estuche.', 'p24', 3],
]

export const products = seeds.map(([name, category, price, material, finish, dimensions, description, photo, stock, dual], index) => {
  const sizes = category === 'Anillos' ? ['12', '14', '16', '18'] : ['Única']
  const finishes: Finish[] = dual ? [finish, finish === 'Dorado' ? 'Plateado' : 'Dorado'] : [finish]
  return {
    id: photo, name, category, price, material, finish, dimensions, description,
    photos: [photo, ...(['p01','p02','p03','p04','p05','p06','p07','p08'].includes(photo) ? [`${photo}-detalle`] : [])],
    featured: index < 4, newest: index >= 8 && index < 12,
    variants: finishes.flatMap((option, finishIndex) => sizes.map((size, sizeIndex): Variant => ({
      id: `${option}-${size}`, finish: option, size,
      stock: stock === 0 ? 0 : Math.max(1, stock - sizeIndex * 2 - finishIndex * 2),
    }))),
  }
})

export type Product = typeof products[number]
export const byId = new Map(products.map(product => [product.id, product]))
export const materials = [...new Set(products.map(product => product.material))]
export const money = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' }).format
export const variantLabel = (variant: Variant) => variant.size === 'Única' ? variant.finish : `${variant.finish} · Talla ${variant.size}`
export const photoUrl = (name: string) => `${import.meta.env.BASE_URL}fotos/${name}.webp`
