import { figmaCrops } from './figma-crops.js'

export const categories = [
  { id: 'mujer', name: 'Dama', crop: 'I1:1682;1:6032', hero: 'cb466.png', title: 'Estilo ligero este verano', intro: 'Prendas diseñadas para acompañarte con estilo y comodidad.' },
  { id: 'hombre', name: 'Hombre', crop: 'I1:1683;1:6045', hero: '671d8.png', title: '¡Encuentra tu look para este verano!', intro: 'Descubre nuestra colección de camisas, polos, shorts y accesorios para hombre.' },
  { id: 'infantil', name: 'Niños', crop: 'I1:1684;1:6058', scene: [2, 0], title: '¡Encuentra tu conjunto favorito para este verano!', intro: 'Explora nuestra colección de camisetas, vestidos, conjuntos y accesorios para niñas y niños.' },
  { id: 'mascotas', name: 'Mascotas', crop: 'I1:1685;1:6070', hero: '66efa.png', title: '¡Verano para tu mascota!', intro: 'Accesorios ligeros para los paseos de verano de tu mascota.' },
]

export const colorSwatches = {
  Amarillo: '#f4d458', Azul: '#263f65', Celeste: '#9fc4e5', Coral: '#e77d72',
  Crema: '#e9ddc5', Rosa: '#edaab5', Terracota: '#b96a4e', Verde: '#788369',
}

const fit = ['S', 'M', 'L', 'XL']
const kids = ['4', '6', '8', '10', '12']
const onesize = ['Única']
const data = [
  ['sobrecamisa-terracota', 'Sobrecamisa de lino terracota', ['mujer'], 'Terracota', 160, 208, '1:1696', fit, 'Sobrecamisa de lino de manga corta y corte relajado.'],
  ['sobrecamisa-corta', 'Sobrecamisa de lino terracota', ['mujer'], 'Terracota', 500, null, '1:1706', fit, 'Modelo corto de lino, con cuello abierto y botones al frente.'],
  ['vestido-crema', 'Vestido de lino color crema', ['mujer'], 'Crema', 400, null, '1:1717', fit, 'Vestido de lino sin mangas, de silueta ligera y falda larga.'],
  ['sobrecamisa-verde', 'Sobrecamisa ligera verde unisex', ['hombre', 'mujer'], 'Verde', 189, 200, '1:1728', fit, 'Sobrecamisa ligera de corte unisex para llevar abierta o abotonada.'],
  ['camiseta-azul', 'Camiseta de algodón para hombre azul', ['hombre'], 'Azul', 25, null, '1:1744', fit, 'Camiseta azul marino de algodón, con cuello redondo y manga corta.'],
  ['polo-marino', 'Polo azul marino para hombre', ['hombre'], 'Azul', 50, null, '1:1759', fit, 'Polo de manga corta con cuello y tapeta de botones.'],
  ['camisa-celeste', 'Camisa de lino celeste', ['hombre'], 'Celeste', 500, null, '1:1769', fit, 'Camisa fresca de lino celeste, con botones y bolsillo en el pecho.'],
  ['bandana-perro', 'Bandana coral para perro', ['mascotas'], 'Coral', 400, null, '1:1780', ['S', 'M', 'L'], 'Bandana coral de tela ligera para los paseos de verano.'],
  ['camiseta-ninos', 'Camiseta infantil de algodón amarilla', ['infantil'], 'Amarillo', 189, 200, '1:1791', kids, 'Camiseta amarilla suave, con manga corta y cuello redondo.'],
  ['bandana-ligera', 'Bandana ligera para mascota en color coral', ['mascotas'], 'Coral', 25, null, '1:1807', onesize, 'Bandana coral para darle un toque de color al paseo.'],
  ['sandalias-rosa', 'Sandalias infantiles rosadas', ['infantil'], 'Rosa', 25, null, '1:1850', ['25', '27', '29', '31'], 'Sandalias rosas con tiras ajustables para los días de sol.'],
  ['vestido-arena', 'Vestido de lino Arena', ['mujer'], 'Crema', 160, 208, '1:1871', fit, 'Vestido largo de lino ligero y sin mangas. Su corte relajado es ideal para paseos, vacaciones y días de calor.'],
  ['chaleco-celeste', 'Chaleco de malla celeste para perro', ['mascotas'], 'Celeste', 50, null, '1:1923', ['S', 'M', 'L'], 'Chaleco de malla ligera en color celeste, pensado para paseos.'],
  ['chaleco-verde', 'Chaleco de malla verde para perro', ['mascotas'], 'Verde', 69, null, '1:1934', ['S', 'M', 'L'], 'Chaleco verde de malla para los días de calor.'],
  ['vestido-coral', 'Vestido coral para niña', ['infantil'], 'Coral', 99, 130, '1:1945', kids, 'Vestido coral sin mangas y con tirantes para los días de verano.'],
  ['vestido-largo', 'Vestido largo de lino color crema', ['mujer'], 'Crema', 149, 230, '1:1959', fit, 'Vestido de lino color crema, largo y sin mangas.'],
]

export const products = data.map(([id, name, groups, color, price, oldPrice, crop, sizes, description]) => ({
  id, name, groups, color, price, oldPrice, photo: figmaCrops[crop], sizes, description,
}))
export const productsById = new Map(products.map(product => [product.id, product]))
export const featured = products.slice(0, 10)
export const arrivals = [products[10], products[1], products[11], products[5], products[3], products[12], products[13], products[14], products[15]]

export const maxPrice = 1000
export const emptyFilters = { category: '', color: '', min: 0, max: maxPrice }

const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()

export function filterProducts(items, query, { category, color, min, max }) {
  const words = normalize(query).split(/\s+/).filter(Boolean)
  return items.filter(item => {
    if (category && !item.groups.includes(category)) return false
    if (color && item.color !== color) return false
    if (item.price < min || item.price > max) return false
    const searchable = normalize([item.name, item.description, item.color, ...item.groups].join(' '))
    return words.every(word => searchable.includes(word))
  })
}

export const formatPrice = new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN' }).format

export function readCart() {
  try {
    const value = JSON.parse(localStorage.getItem('mundo-solar-cart-v1') ?? '[]')
    if (!Array.isArray(value)) return []
    return value.filter(entry => {
      const item = productsById.get(entry?.id)
      return item?.sizes.includes(entry.size) && Number.isInteger(entry.quantity) && entry.quantity > 0 && entry.quantity <= 99
    })
  } catch {
    return []
  }
}

export function cartQuantity(cart, id, size, amount) {
  const entry = cart.find(item => item.id === id && item.size === size)
  const next = Math.max(0, Math.min(99, (entry?.quantity ?? 0) + amount))
  if (!entry) return next ? [...cart, { id, size, quantity: next }] : cart
  if (!next) return cart.filter(item => item !== entry)
  return cart.map(item => item === entry ? { ...item, quantity: next } : item)
}
