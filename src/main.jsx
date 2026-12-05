import React, { useEffect, useId, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/jost'
import '@fontsource-variable/inter'
import {
  arrivals, cartQuantity, categories, colorSwatches, emptyFilters, featured,
  filterProducts, formatPrice, maxPrice, products, productsById, readCart,
} from './catalog.js'
import { figmaCrops } from './figma-crops.js'
import './styles.css'

const asset = name => `/assets/${name}`
const iconFiles = {
  search: 'd7349.svg', bag: 'fb223.svg', heart: 'f094c.svg', profile: 'fe5af.svg',
  drop: '72ad5.svg', mail: '8cb3d.svg', pin: '15b8f.svg', phone: 'b5dc4.svg',
  send: '352ee.svg',
}

function Icon({ name, className = '' }) {
  return <img className={`icon ${className}`} src={asset(iconFiles[name])} alt="" aria-hidden="true" />
}

function Art({ photo, className = '', alt = '' }) {
  const [file, width, height, left, top] = photo
  return (
    <span className={`art ${className}`}>
      <img src={asset(file)} alt={alt} loading="lazy" draggable="false"
        style={{ width: `${width}%`, height: `${height}%`, left: `${left}%`, top: `${top}%` }} />
    </span>
  )
}

function EditorialScene({ column, row, className = '' }) {
  return <span className={`editorial-scene ${className}`} aria-hidden="true">
    <span className="editorial-tile">
      <img alt="" src={asset('ec0ec.png')} style={{ left: `${-column * 100}%`, top: `${-row * 100}%` }} />
    </span>
  </span>
}

const nav = [
  ['inicio', 'Inicio'], ['nosotros', 'Nosotros'], ['catalogo', 'Categorías'],
  ['ofertas', 'Ofertas'], ['contacto', 'Contacto'],
]

function Header({ route, query, onQuery, openCart, quantity, showCatalog }) {
  const [accountOpen, setAccountOpen] = useState(false)
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#inicio" aria-label="Mundo Solar, inicio">
          <img src={asset('1b12f.png')} alt="Mundo Solar" width="144" height="54" />
        </a>
        <nav className="navigation" aria-label="Menú principal">
          {nav.map(([id, name]) => <a key={id} href={`#${id}`} aria-current={route === id ? 'page' : undefined}>{name}</a>)}
        </nav>
        <form className="header-search" role="search" onSubmit={event => { event.preventDefault(); showCatalog() }}>
          <button type="submit" aria-label="Buscar en todo el catálogo"><Icon name="search" /></button>
          <input aria-label="Buscar productos" type="search" placeholder="Buscar productos" value={query}
            onChange={event => onQuery(event.target.value, true)} />
        </form>
        <div className="header-actions">
          <a className="icon-button" href="#favoritos" aria-label="Favoritos"><Icon name="heart" /></a>
          <button className="icon-button cart-button" type="button" onClick={openCart} aria-label={`Abrir carrito, ${quantity} productos`}>
            <Icon name="bag" />{quantity > 0 && <span className="cart-count">{quantity}</span>}
          </button>
          <div className="account">
            <button className="icon-button account-toggle" type="button" aria-label="Opciones de compra" aria-expanded={accountOpen} onClick={() => setAccountOpen(value => !value)}>
              <Icon name="profile" /><Icon name="drop" className="chevron" />
            </button>
            {accountOpen && <div className="account-menu" onBlur={event => {
              if (!event.currentTarget.parentElement.contains(event.relatedTarget)) setAccountOpen(false)
            }}>
              <button type="button" onClick={() => { setAccountOpen(false); openCart() }}>Mi carrito</button>
              <a href="#favoritos" onClick={() => setAccountOpen(false)}>Mis favoritos</a>
              <a href="#contacto" onClick={() => setAccountOpen(false)}>Contacto</a>
            </div>}
          </div>
        </div>
      </div>
    </header>
  )
}

function HomeHero() {
  return <section className="hero home-hero">
    <img className="hero-image" src={asset('ca5ac.png')} alt="" fetchPriority="high" />
    <div className="hero-content">
      <h1>Vístete con estilo<br />Mundo Solar</h1>
      <p>Ropa de verano para mujeres, hombres, niñas y niños, y accesorios para mascotas. Comodidad y estilo para toda la familia.</p>
    </div>
  </section>
}

function AboutIntro({ standalone = false }) {
  return <section className="about-intro wrap">
    <div>
      <h2>¿Quiénes somos?</h2>
      <p>En Mundo Solar creemos que el verano se disfruta mejor en familia. Diseñamos colecciones con prendas ligeras, cortes cómodos y colores inspirados en los días al sol.</p>
      <p className="about-note">Creamos ropa fresca para toda la familia, incluyendo a los más pequeños y a tus mascotas, con materiales sostenibles y procesos de fabricación éticos.</p>
      <a className="btn" href={standalone ? '#catalogo' : '#nosotros'}>{standalone ? 'Ver colección' : 'Conoce más'}</a>
    </div>
    <Art photo={figmaCrops['1:1677']} className="about-photo" alt="Mujer con una camisa de lino y su perro junto al mar" />
  </section>
}

function Categories() {
  return <section className="category-section wrap">
    <h2>Compra por categoría</h2>
    <div className="category-grid">
      {categories.map(group => <a className="category-card" key={group.id} href={`#${group.id}`}>
        <Art photo={figmaCrops[group.crop]} />
        <span className="category-label">{group.name}</span>
      </a>)}
    </div>
  </section>
}

function Price({ product }) {
  return <span className="price">{formatPrice(product.price)} {product.oldPrice && <del>{formatPrice(product.oldPrice)}</del>}</span>
}

function ProductCard({ product, openProduct, addProduct, toggleFavorite, favorite }) {
  return <article className="product">
    <div className="product-media">
      <button className="product-photo" type="button" aria-label={`Ver ${product.name}`} onClick={() => openProduct(product)}>
        <Art photo={product.photo} />
      </button>
      {product.oldPrice && <span className="sale-tag">−{Math.round((1 - product.price / product.oldPrice) * 100)}%</span>}
      <button className={`save-button ${favorite ? 'saved' : ''}`} type="button" aria-pressed={favorite}
        aria-label={`Favorito: ${product.name}`} onClick={() => toggleFavorite(product.id)}>
        {favorite ? '♥' : <Icon name="heart" />}
      </button>
    </div>
    <button className="product-name" type="button" onClick={() => openProduct(product)}>{product.name}</button>
    <Price product={product} />
    <button className="btn add-small" type="button" onClick={() => addProduct(product, product.sizes.length === 1 ? product.sizes[0] : undefined)}>Agregar al carrito</button>
  </article>
}

function ProductGrid({ title, items, link, cardActions }) {
  return <section className="products-section wrap">
    <div className="section-title"><h2>{title}</h2>{link && <a href="#catalogo">Ver todos</a>}</div>
    <div className="product-grid">
      {items.map(product => <ProductCard key={product.id} product={product} {...cardActions} favorite={cardActions.favorites.includes(product.id)} />)}
    </div>
  </section>
}

function CollectionBanner() {
  return <section className="collection-banner">
    <div className="collection-image"><Art photo={figmaCrops['1:1822']} /></div>
    <div className="hero-content">
      <h2>Nueva colección<br />de verano</h2>
      <p>Descubre ropa ligera y accesorios para los días de sol. Aprovecha las ofertas en artículos seleccionados.</p>
      <a className="btn" href="#ofertas">Ver ofertas</a>
    </div>
  </section>
}

function CategoryHero({ category }) {
  return <section className={`hero category-hero ${category.id}`}>
    {category.hero ? <img className="hero-image" src={asset(category.hero)} alt="" /> : <EditorialScene column={category.scene[0]} row={category.scene[1]} />}
    <div className="hero-content">
      <h1>{category.title}</h1><p>{category.intro}</p>
      <a href="#filtros" className="btn" onClick={event => { event.preventDefault(); document.getElementById('filtros')?.scrollIntoView({ behavior: 'smooth' }) }}>Ver colección</a>
    </div>
  </section>
}

function OffersHero() {
  return <section className="hero offers-hero">
    <EditorialScene column={1} row={2} />
    <div className="hero-content">
      <span className="sale-tag">Temporada de verano</span>
      <h1>Ofertas de verano</h1>
      <p>Descuentos en ropa de verano para toda la familia y accesorios para mascotas.</p>
    </div>
  </section>
}

function Filters({ query, onQuery, filters, onFilters, clear, count }) {
  const formId = useId()
  const change = (key, value) => onFilters({ ...filters, [key]: value })
  return <div className="filter-area wrap" id="filtros">
    <div className="filters" role="search" aria-label="Filtros de catálogo">
      <label>
        <span>Buscar por nombre</span>
        <span className="catalog-search">
          <Icon name="search" />
          <input type="search" placeholder="Ej. camisa de lino" value={query} onChange={event => onQuery(event.target.value)} />
        </span>
      </label>
      <label>
        <span>Categoría</span>
        <select value={filters.category} onChange={event => change('category', event.target.value)}>
          <option value="">Todas las categorías</option>
          {categories.map(group => <option value={group.id} key={group.id}>{group.name}</option>)}
        </select>
      </label>
      <label>
        <span>Color</span>
        <select value={filters.color} onChange={event => change('color', event.target.value)}>
          <option value="">Todos los colores</option>
          {Object.keys(colorSwatches).map(color => <option key={color}>{color}</option>)}
        </select>
      </label>
      <fieldset className="price-filter">
        <legend>Rango de precio</legend>
        <output id={formId}>{formatPrice(filters.min)} – {formatPrice(filters.max)}</output>
        <div className="range" style={{ '--min': `${filters.min / 10}%`, '--max': `${filters.max / 10}%` }}>
          <input type="range" aria-label="Precio mínimo" aria-describedby={formId} min={0} max={maxPrice} step={1}
            value={filters.min} onChange={event => change('min', Math.min(filters.max - 1, Number(event.target.value)))} />
          <input type="range" aria-label="Precio máximo" aria-describedby={formId} min={0} max={maxPrice} step={1}
            value={filters.max} onChange={event => change('max', Math.max(filters.min + 1, Number(event.target.value)))} />
        </div>
      </fieldset>
    </div>
    <div className="filter-summary">
      <span role="status">{count} {count === 1 ? 'producto' : 'productos'}</span>
      {(query || filters.category || filters.color || filters.min > 0 || filters.max < maxPrice) &&
        <button type="button" onClick={clear}>Limpiar filtros</button>}
    </div>
  </div>
}

function Footer() {
  return <footer className="site-footer" id="contacto">
    <div className="foot-main wrap">
      <div>
        <h2>Mantente al día con Mundo Solar</h2>
        <p>Conoce las novedades y lanzamientos de nuestra colección de verano.</p>
        <a className="foot-contact" href="mailto:contacto@mundosolar.com"><Icon name="send" /> Escríbenos</a>
      </div>
      <div>
        <h2>Contacto</h2>
        <p><Icon name="pin" /> Lima, Perú</p>
        <a href="tel:+51962690195"><Icon name="phone" /> +51 962 690 195</a>
        <a href="mailto:contacto@mundosolar.com"><Icon name="mail" /> contacto@mundosolar.com</a>
      </div>
      <div>
        <h2>Conócenos</h2>
        <a href="#nosotros">Sobre nosotros</a>
        <a href="#catalogo">Nuestra colección</a>
        <a href="#ofertas">Ofertas de verano</a>
      </div>
      <div>
        <h2>Categorías</h2>
        {categories.map(group => <a key={group.id} href={`#${group.id}`}>{group.name}</a>)}
      </div>
    </div>
    <div className="foot-bottom wrap">
      <p>© 2026 Mundo Solar. Todos los derechos reservados.</p>
    </div>
  </footer>
}

function Modal({ type, titleId, close, children }) {
  const dialog = useRef(null)
  useEffect(() => {
    const node = dialog.current
    node.showModal()
    const old = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      if (node.open) node.close()
      document.body.style.overflow = old
    }
  }, [])
  return <dialog ref={dialog} className={type} aria-labelledby={titleId} onCancel={event => { event.preventDefault(); close() }}
    onClick={event => {
      if (event.target !== event.currentTarget) return
      const rect = event.currentTarget.getBoundingClientRect()
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) close()
    }}>
    {children}
  </dialog>
}

function ProductDetail({ product, close, add }) {
  const [size, setSize] = useState(product.sizes.length === 1 ? product.sizes[0] : '')
  const [sizeError, setSizeError] = useState(false)
  return <Modal type="detail-dialog" titleId="detail-title" close={close}>
    <button className="close" type="button" aria-label="Cerrar ficha" onClick={close}>×</button>
    <div className="detail-layout">
      <Art photo={product.photo} className="detail-photo" alt={product.name} />
      <div className="detail-copy">
        <h2 id="detail-title">{product.name}</h2>
        <Price product={product} />
        <p>{product.description}</p>
        <p className="detail-color"><span style={{ background: colorSwatches[product.color] }} /> {product.color}</p>
        <fieldset className="sizes">
          <legend>Talla</legend>
          {product.sizes.map(item => <button className={item === size ? 'active' : ''} key={item} type="button" aria-pressed={size === item}
            onClick={() => { setSize(item); setSizeError(false) }}>{item}</button>)}
        </fieldset>
        {sizeError && <p className="field-error" role="alert">Selecciona una talla.</p>}
        <button className="btn" type="button" onClick={() => {
          if (!size) { setSizeError(true); return }
          add(product, size)
        }}>Agregar al carrito</button>
      </div>
    </div>
  </Modal>
}

function Checkout({ cart, total, back, close, complete }) {
  const [receipt, setReceipt] = useState(null)
  function confirm(event) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    setReceipt({ name: fields.get('name').trim(), email: fields.get('email').trim(), total, method: fields.get('method') })
    complete()
  }

  return <Modal key={receipt ? 'receipt' : 'payment'} type="cart-drawer" titleId="checkout-title" close={close}>
    <div className="cart-top">
      <h2 id="checkout-title">{receipt ? 'Pedido confirmado' : 'Finalizar compra'}</h2>
      <button className="close" type="button" aria-label="Cerrar" onClick={close}>×</button>
    </div>
    {receipt ? <div className="checkout-body">
      <h3>¡Gracias, {receipt.name}!</h3>
      <p>Tu pedido en Mundo Solar está confirmado.</p>
      <dl className="checkout-summary">
        <dt>Correo de contacto</dt><dd>{receipt.email}</dd>
        <dt>Método de pago</dt><dd>{receipt.method}</dd>
        <dt>Total del pedido</dt><dd>{formatPrice(receipt.total)}</dd>
      </dl>
      <button className="btn" type="button" onClick={close}>Seguir comprando</button>
    </div> : <form className="checkout-body" onSubmit={confirm}>
      <h3>Resumen del pedido</h3>
      <ul className="checkout-items">{cart.map(({ id, size, quantity }) => {
        const product = productsById.get(id)
        return <li key={id + ':' + size}><span>{product.name} · {size} × {quantity}</span><strong>{formatPrice(product.price * quantity)}</strong></li>
      })}</ul>
      <label>Nombre y apellido<input name="name" autoComplete="name" required maxLength="90" pattern={'.*\\S.*'} /></label>
      <label>Correo electrónico<input name="email" type="email" autoComplete="email" placeholder="nombre@ejemplo.com" required pattern={'[^@\\s]+@[^@\\s]+\\.[^@\\s]+'} title="Ingresa un correo como nombre@ejemplo.com" /></label>
      <label>Método de pago<select name="method"><option>Tarjeta</option><option>Yape</option><option>Plin</option><option>Pago contra entrega</option></select></label>
      <div className="checkout-total"><span>Total</span><strong>{formatPrice(total)}</strong></div>
      <button type="submit" className="btn">Confirmar compra</button>
      <button type="button" className="clear-cart" onClick={back}>Volver al carrito</button>
    </form>}
  </Modal>
}

function Cart({ cart, change, clear, close }) {
  const [checkout, setCheckout] = useState(false)
  const total = cart.reduce((sum, item) => sum + productsById.get(item.id).price * item.quantity, 0)
  if (checkout) return <Checkout cart={cart} total={total} back={() => setCheckout(false)} close={close} complete={clear} />
  return <Modal type="cart-drawer" titleId="cart-title" close={close}>
    <div className="cart-top">
      <h2 id="cart-title">Mi carrito</h2>
      <button className="close" type="button" aria-label="Cerrar carrito" onClick={close}>×</button>
    </div>
    {cart.length ? <>
      <div className="cart-rows">
        {cart.map(({ id, size, quantity }) => {
          const p = productsById.get(id)
          return <div key={`${id}:${size}`} className="cart-row">
            <Art photo={p.photo} className="cart-thumb" />
            <div>
              <h3>{p.name}</h3>
              <p>{p.color} · Talla {size}</p>
              <div className="quantity">
                <button type="button" aria-label={`Quitar una unidad de ${p.name}`} onClick={() => change(id, size, -1)}>−</button>
                <span aria-label="Cantidad">{quantity}</span>
                <button type="button" aria-label={`Añadir una unidad de ${p.name}`} disabled={quantity >= 99} onClick={() => change(id, size, 1)}>+</button>
              </div>
            </div>
            <div className="cart-item-price">
              <strong>{formatPrice(p.price * quantity)}</strong>
              <button type="button" onClick={() => change(id, size, -quantity)} aria-label={`Eliminar ${p.name} del carrito`}>Eliminar</button>
            </div>
          </div>
        })}
      </div>
      <div className="cart-totals">
        <p><span>Subtotal</span><strong>{formatPrice(total)}</strong></p>
        <button type="button" className="btn" onClick={() => setCheckout(true)}>Continuar al pago</button>
        <button type="button" className="clear-cart" onClick={close}>Seguir comprando</button>
        <button type="button" className="clear-cart" onClick={clear}>Vaciar carrito</button>
      </div>
    </> : <div className="empty-cart">
      <Icon name="bag" /><h3>Tu carrito está vacío</h3>
      <button type="button" className="btn" onClick={close}>Ver productos</button>
    </div>}
  </Modal>
}

const readRoute = () => window.location.hash.slice(1) || 'inicio'
const groupIds = categories.map(group => group.id)
const catalogRoutes = ['catalogo', 'ofertas', 'favoritos', ...groupIds]

function App() {
  const [route, setRoute] = useState(readRoute)
  const [query, setQuery] = useState('')
  const [filters, setFilters] = useState(emptyFilters)
  const [product, setProduct] = useState(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [cart, setCart] = useState(readCart)
  const [favorites, setFavorites] = useState(() => {
    try {
      const value = JSON.parse(localStorage.getItem('mundo-solar-favorites-v1') ?? '[]')
      return Array.isArray(value) ? value.filter(id => productsById.has(id)) : []
    } catch { return [] }
  })

  useEffect(() => {
    function navigate() {
      const next = readRoute()
      setRoute(next)
      setFilters(emptyFilters)
      if (next !== 'catalogo') setQuery('')
      if (next === 'contacto') requestAnimationFrame(() => document.getElementById('contacto')?.scrollIntoView())
      else window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', navigate)
    if (readRoute() === 'contacto') navigate()
    return () => window.removeEventListener('hashchange', navigate)
  }, [])

  useEffect(() => {
    try { localStorage.setItem('mundo-solar-cart-v1', JSON.stringify(cart)) } catch { /* Storage can be unavailable. */ }
  }, [cart])
  useEffect(() => {
    try { localStorage.setItem('mundo-solar-favorites-v1', JSON.stringify(favorites)) } catch { /* Storage can be unavailable. */ }
  }, [favorites])

  const category = categories.find(item => item.id === route)
  const inCatalog = catalogRoutes.includes(route)
  const groupItems = products.filter(p => route === 'favoritos' ? favorites.includes(p.id) :
    route === 'ofertas' ? Boolean(p.oldPrice) : !category || p.groups.includes(category.id))
  const results = filterProducts(groupItems, query, filters)
  const quantity = cart.reduce((sum, item) => sum + item.quantity, 0)
  const changeCart = (id, size, delta) => setCart(old => cartQuantity(old, id, size, delta))
  const openProduct = item => setProduct(item)
  function addProduct(item, size) {
    if (!size) { openProduct(item); return }
    changeCart(item.id, size, 1)
    setProduct(null)
    setCartOpen(true)
  }
  function showCatalog() {
    if (route !== 'catalogo') window.location.hash = 'catalogo'
    else document.getElementById('filtros')?.scrollIntoView({ behavior: 'smooth' })
  }
  function queryChange(value, global = false) {
    setQuery(value)
    if (global && route !== 'catalogo') window.location.hash = 'catalogo'
  }
  function clearFilters() { setFilters(emptyFilters); setQuery('') }
  const cardActions = {
    openProduct, addProduct, favorites,
    toggleFavorite: id => setFavorites(old => old.includes(id) ? old.filter(item => item !== id) : [...old, id]),
  }

  return <>
    <a className="skip-link" href="#contenido" onClick={event => { event.preventDefault(); document.getElementById('contenido')?.focus() }}>Saltar al contenido</a>
    <Header route={route} query={query} quantity={quantity} onQuery={queryChange} openCart={() => setCartOpen(true)} showCatalog={showCatalog} />
    <main id="contenido" tabIndex={-1}>
      {route === 'nosotros' ? <>
        <section className="hero about-hero"><EditorialScene column={0} row={0} /><div className="hero-content">
          <h1>Conoce a<br />Mundo Solar</h1>
          <p>Una tienda de ropa de verano para toda la familia. Explora prendas ligeras y accesorios para los días de sol.</p>
          <a href="#catalogo" className="btn">Ver colección</a>
        </div></section>
        <AboutIntro standalone />
      </> : inCatalog ? <>
        {category ? <CategoryHero category={category} /> : route === 'ofertas' ? <OffersHero /> :
          <div className="catalog-heading wrap"><h1>{route === 'favoritos' ? 'Mis favoritos' : 'Catálogo de verano'}</h1></div>}
        <Filters query={query} onQuery={queryChange} filters={filters} onFilters={setFilters} clear={clearFilters} count={results.length} />
        {results.length ? <ProductGrid title={route === 'ofertas' ? 'Ofertas especiales' : query.trim() ? 'Resultados de búsqueda' : 'Productos'} items={results} cardActions={cardActions} /> :
          <section className="empty-results wrap">
            <h2>{route === 'favoritos' && !favorites.length ? 'Todavía no tienes favoritos' : 'No encontramos productos'}</h2>
            <p>{route === 'favoritos' && !favorites.length ? 'Guarda los productos que te gusten con el ícono de corazón.' : 'Prueba con otro nombre o cambia los filtros.'}</p>
            {route === 'favoritos' && !favorites.length ? <a className="btn" href="#catalogo">Ver catálogo</a> :
              <button type="button" className="btn" onClick={clearFilters}>Limpiar filtros</button>}
          </section>}
      </> : <>
        <HomeHero />
        <AboutIntro />
        <Categories />
        <ProductGrid title="Productos destacados" items={featured} link cardActions={cardActions} />
        <CollectionBanner />
        <ProductGrid title="Nuevos ingresos" items={arrivals} link cardActions={cardActions} />
      </>}
    </main>
    <Footer />
    {product && <ProductDetail key={product.id} product={product} close={() => setProduct(null)} add={addProduct} />}
    {cartOpen && <Cart cart={cart} change={changeCart} clear={() => setCart([])} close={() => setCartOpen(false)} />}
  </>
}

createRoot(document.getElementById('root')).render(<App />)
