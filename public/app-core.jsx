// State management & app shell
const { useState, useEffect, useRef, useMemo } = React;

const AppCtx = React.createContext(null);
const useApp = () => React.useContext(AppCtx);

function AppProvider({ children }) {
  const [route, setRoute] = useState({ page: 'home' });
  const [cart, setCart] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [favs, setFavs] = useState(new Set());
  const cartIconRef = useRef(null);

  const go = (page, params = {}) => {
    setRoute({ page, ...params });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart = (product, opts = {}) => {
    const key = product.id + '|' + (opts.color || product.colors[0]) + '|' + (opts.material || 'PLA');
    setCart(prev => {
      const ex = prev.find(l => l.key === key);
      if (ex) return prev.map(l => l.key === key ? { ...l, qty: l.qty + (opts.qty || 1) } : l);
      return [...prev, { key, product, color: opts.color || product.colors[0], material: opts.material || 'PLA', qty: opts.qty || 1 }];
    });
    setToast({ msg: `${product.name} agregado al carrito`, t: Date.now() });
    if (cartIconRef.current) {
      cartIconRef.current.classList.remove('cart-pulse');
      void cartIconRef.current.offsetWidth;
      cartIconRef.current.classList.add('cart-pulse');
    }
  };

  const flyTo = (sourceEl, art) => {
    if (!sourceEl || !cartIconRef.current) return;
    const s = sourceEl.getBoundingClientRect();
    const t = cartIconRef.current.getBoundingClientRect();
    const fly = document.createElement('div');
    fly.className = 'fly';
    fly.style.left = s.left + 'px';
    fly.style.top = s.top + 'px';
    fly.style.width = s.width + 'px';
    fly.style.height = s.height + 'px';
    fly.style.borderRadius = '12px';
    fly.style.background = getComputedStyle(sourceEl).background;
    fly.style.setProperty('--fly-to', `translate(${t.left - s.left + 20}px, ${t.top - s.top + 20}px)`);
    document.body.appendChild(fly);
    setTimeout(() => fly.remove(), 700);
  };

  const updateQty = (key, qty) => {
    setCart(prev => qty <= 0 ? prev.filter(l => l.key !== key) : prev.map(l => l.key === key ? { ...l, qty } : l));
  };
  const removeLine = (key) => setCart(prev => prev.filter(l => l.key !== key));

  const toggleFav = (id) => setFavs(prev => {
    const n = new Set(prev);
    n.has(id) ? n.delete(id) : n.add(id);
    return n;
  });

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2400);
    return () => clearTimeout(t);
  }, [toast]);

  const cartCount = cart.reduce((s, l) => s + l.qty, 0);
  const cartSubtotal = cart.reduce((s, l) => s + l.product.price * l.qty, 0);

  return (
    <AppCtx.Provider value={{ route, go, cart, cartCount, cartSubtotal, addToCart, flyTo, updateQty, removeLine, drawerOpen, setDrawerOpen, cartIconRef, favs, toggleFav }}>
      {children}
      {toast && (
        <div className={`toast ${toast ? 'on' : ''}`}>
          <span className="ok"><Icon name="check" size={12} stroke={3} /></span>
          {toast.msg}
        </div>
      )}
    </AppCtx.Provider>
  );
}

// ---------------- NAV ----------------
function Nav() {
  const { route, go, cartCount, setDrawerOpen, cartIconRef } = useApp();
  const links = [
    { id: 'home', l: 'Inicio' },
    { id: 'catalog', l: 'Productos' },
    { id: 'config', l: 'Impresión a pedido' },
    { id: 'reviews', l: 'Reseñas' },
    { id: 'about', l: 'Nosotros' },
    { id: 'contact', l: 'Contacto' },
  ];
  return (
    <nav className="nav">
      <div className="container nav-inner">
        <a className="brand" onClick={() => go('home')} style={{cursor:'pointer'}}>
          <Logo size={38} />
          <div className="brand-text">GLÖD<span>3D PRINTS · ARG</span></div>
        </a>
        <div className="nav-links">
          {links.map(l => (
            <a key={l.id} className={`nav-link ${route.page === l.id ? 'active' : ''}`} onClick={() => go(l.id)}>{l.l}</a>
          ))}
        </div>
        <div className="search">
          <Icon name="search" size={16} />
          <input placeholder="Buscar productos..." />
        </div>
        <div className="nav-actions">
          <button className="icon-btn"><Icon name="heart" /></button>
          <button className="icon-btn"><Icon name="user" /></button>
          <button className="icon-btn" ref={cartIconRef} onClick={() => setDrawerOpen(true)}>
            <Icon name="cart" />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
        </div>
      </div>
    </nav>
  );
}

// ---------------- PRODUCT CARD ----------------
function ProductCard({ p }) {
  const { addToCart, flyTo, go, favs, toggleFav } = useApp();
  const artRef = useRef(null);
  return (
    <div className="card" onClick={() => go('product', { id: p.id })}>
      <div className={`card-art ${p.bg}`} ref={artRef}>
        {p.tag && <div className="card-tag">{p.tag}</div>}
        <button className={`card-fav ${favs.has(p.id) ? 'on' : ''}`} onClick={(e) => { e.stopPropagation(); toggleFav(p.id); }}>
          <Icon name="heart" size={16} />
        </button>
        <LampSVG shape={p.shape} color={p.colors[0]} />
      </div>
      <div className="card-body">
        <div className="card-cat">{p.catLabel}</div>
        <div className="card-name">{p.name}</div>
        <div className="card-row">
          <div>
            <div className="card-price">{fmt(p.price)}</div>
            <div className="card-colors">
              {p.colors.slice(0,4).map((c,i) => <span key={i} className="color-dot" style={{background: c}} />)}
            </div>
          </div>
          <button className="card-add" onClick={(e) => { e.stopPropagation(); flyTo(artRef.current); addToCart(p); }}>
            <Icon name="plus" size={18} stroke={2.4} />
          </button>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { AppCtx, useApp, AppProvider, Nav, ProductCard });
