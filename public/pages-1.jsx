// Page: Home
function HomePage() {
  const { go } = useApp();
  const featured = PRODUCTS.filter(p => p.cat === 'lamparas');
  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="hero-grid">
            <div>
              <span className="eyebrow">Diseño + Impresión 3D · Argentina</span>
              <h1 className="hero-title">Objetos impresos en 3D que <em>iluminan</em> tu casa.</h1>
              <p className="hero-sub">Lámparas, figuras y piezas a medida diseñadas y producidas en nuestro taller. Envío a todo el país en 4 a 8 días hábiles.</p>
              <div className="hero-cta">
                <button className="btn btn-primary btn-lg" onClick={() => go('catalog')}>Ver catálogo <Icon name="arrow" size={16} /></button>
                <button className="btn btn-ghost btn-lg" onClick={() => go('config')}>Imprimir a pedido</button>
              </div>
              <div className="hero-meta">
                <div className="hero-meta-item"><div className="n">+1.200</div><div className="l">Pedidos enviados</div></div>
                <div className="hero-meta-item"><div className="n">23</div><div className="l">Provincias</div></div>
                <div className="hero-meta-item"><div className="n">4.9★</div><div className="l">Calificación</div></div>
              </div>
            </div>
            <div className="hero-art">
              <div className="hero-lamp">
                <LampSVG shape="anemona" color="#fbe6d2" />
              </div>
              <div className="hero-tag t1">
                <span className="dot" style={{background:'#5fa97a'}}></span>
                <div><div className="k">Material</div><div className="v">PLA biodegradable</div></div>
              </div>
              <div className="hero-tag t2">
                <span className="dot" style={{background:'#e57b39'}}></span>
                <div><div className="k">Hecho en</div><div className="v">CABA, Argentina</div></div>
              </div>
              <div className="hero-tag t3">
                <Icon name="truck" size={16} />
                <div><div className="k">Envío</div><div className="v">A todo el país</div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <div className="features-grid">
            {[
              { i: 'truck', t: 'Envíos a todo el país', d: 'Andreani, Correo Argentino y moto en CABA.' },
              { i: 'box', t: 'Embalado con cuidado', d: 'Cada pieza viaja protegida y revisada.' },
              { i: 'shield', t: 'Garantía 30 días', d: 'Cambio o reimpresión sin vueltas.' },
              { i: 'star', t: 'Producción local', d: 'Diseñado y fabricado en nuestro taller.' },
            ].map((f,i) => (
              <div className="feature" key={i}>
                <div className="feature-icon"><Icon name={f.i} size={22} /></div>
                <div><h4>{f.t}</h4><p>{f.d}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <h2>Lámparas destacadas</h2>
              <p>Piezas únicas impresas en 3D, listas para enchufar y disfrutar.</p>
            </div>
            <a className="section-head-link" onClick={() => go('catalog', { filter: 'lamparas' })}>Ver todas →</a>
          </div>
          <div className="grid-products">
            {featured.map(p => <ProductCard key={p.id} p={p} />)}
          </div>
        </div>
      </section>

      <section className="section" style={{paddingTop: 0}}>
        <div className="container">
          <div className="section-head">
            <div>
              <h2>Categorías</h2>
              <p>Encontrá lo que necesitás para tu espacio o tu proyecto.</p>
            </div>
          </div>
          <div className="cats">
            <div className="cat-card cat-1" onClick={() => go('catalog', { filter: 'lamparas' })}>
              <div>
                <div className="count">12 productos</div>
                <h3>Lámparas</h3>
              </div>
              <div className="arrow"><Icon name="arrow" size={18} /></div>
            </div>
            <div className="cat-card cat-2" onClick={() => go('catalog', { filter: 'figuras' })}>
              <div>
                <div className="count">28 productos</div>
                <h3>Figuras y deco</h3>
              </div>
              <div className="arrow"><Icon name="arrow" size={18} /></div>
            </div>
            <div className="cat-card cat-3" onClick={() => go('config')}>
              <div>
                <div className="count">A pedido</div>
                <h3>Imprimí lo que quieras</h3>
              </div>
              <div className="arrow"><Icon name="arrow" size={18} /></div>
            </div>
          </div>
        </div>
      </section>

      <ReviewsSection compact={true} />

      <section className="section" style={{paddingTop: 0}}>
        <div className="container">
          <div className="cta-band">
            <div>
              <h2>¿Tenés un archivo STL?<br/>Lo imprimimos por vos.</h2>
              <p>Subí tu archivo, elegí material y color y recibí una cotización al instante. Producción en 24 a 72 hs.</p>
              <button className="btn btn-accent btn-lg" onClick={() => go('config')}>Cotizar mi impresión <Icon name="arrow" size={16} /></button>
            </div>
            <div className="right">
              <div className="cta-mock">
                <div className="ln"><span className="k">Archivo</span><span className="v">prototipo.stl</span></div>
                <div className="ln"><span className="k">Volumen</span><span className="v">42,3 cm³</span></div>
                <div className="ln"><span className="k">Material</span><span className="v">PLA · Naranja</span></div>
                <div className="ln"><span className="k">Calidad</span><span className="v">0.2 mm</span></div>
                <div className="ln"><span className="k">Tiempo est.</span><span className="v">5 h 12 min</span></div>
                <div className="ln"><span className="k">Total</span><span className="v">$12.450</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

// ---------------- CATALOG ----------------
function CatalogPage() {
  const { route } = useApp();
  const [cat, setCat] = useState(route.filter || 'all');
  const [colors, setColors] = useState(new Set());
  const [maxPrice, setMaxPrice] = useState(50000);
  const [sort, setSort] = useState('featured');

  const filtered = useMemo(() => {
    let f = PRODUCTS.filter(p => {
      if (cat !== 'all' && p.cat !== cat) return false;
      if (p.price > maxPrice) return false;
      if (colors.size > 0 && !p.colors.some(c => colors.has(c))) return false;
      return true;
    });
    if (sort === 'price-asc') f = [...f].sort((a,b) => a.price - b.price);
    if (sort === 'price-desc') f = [...f].sort((a,b) => b.price - a.price);
    if (sort === 'name') f = [...f].sort((a,b) => a.name.localeCompare(b.name));
    return f;
  }, [cat, colors, maxPrice, sort]);

  const toggleColor = (c) => setColors(prev => {
    const n = new Set(prev);
    n.has(c) ? n.delete(c) : n.add(c);
    return n;
  });

  const cats = [
    { id: 'all', l: 'Todos', n: PRODUCTS.length },
    { id: 'lamparas', l: 'Lámparas', n: PRODUCTS.filter(p => p.cat === 'lamparas').length },
    { id: 'figuras', l: 'Figuras y deco', n: PRODUCTS.filter(p => p.cat === 'figuras').length },
  ];

  const activeChips = [
    ...(cat !== 'all' ? [{ k: 'cat', l: cats.find(c => c.id === cat).l, clear: () => setCat('all') }] : []),
    ...[...colors].map(c => ({ k: 'c'+c, l: 'Color', dot: c, clear: () => toggleColor(c) })),
    ...(maxPrice < 50000 ? [{ k: 'price', l: `Hasta ${fmt(maxPrice)}`, clear: () => setMaxPrice(50000) }] : []),
  ];

  return (
    <div className="container catalog">
      <aside className="filters">
        <div className="filter-block">
          <h5>Categoría</h5>
          <div className="filter-list">
            {cats.map(c => (
              <label key={c.id} className="filter-row">
                <input type="radio" name="cat" checked={cat === c.id} onChange={() => setCat(c.id)} />
                {c.l} <span className="ct">{c.n}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="filter-block">
          <h5>Color</h5>
          <div className="color-grid">
            {FILAMENT_COLORS.map(c => (
              <div key={c.hex} className={`color-pick ${colors.has(c.hex) ? 'on' : ''}`}
                style={{background: c.hex}}
                title={c.nm}
                onClick={() => toggleColor(c.hex)} />
            ))}
          </div>
        </div>
        <div className="filter-block">
          <h5>Precio máximo</h5>
          <input type="range" className="range" min="5000" max="50000" step="1000" value={maxPrice} onChange={(e) => setMaxPrice(+e.target.value)} />
          <div className="range-vals"><span>$5.000</span><span>{fmt(maxPrice)}</span></div>
        </div>
        <div className="filter-block">
          <h5>Disponibilidad</h5>
          <div className="filter-list">
            <label className="filter-row"><input type="checkbox" defaultChecked /> Stock disponible <span className="ct">28</span></label>
            <label className="filter-row"><input type="checkbox" /> Hacer a pedido <span className="ct">∞</span></label>
          </div>
        </div>
      </aside>
      <div>
        <div className="catalog-head">
          <div>
            <h1>Catálogo</h1>
            <p>{filtered.length} productos · envío a todo el país</p>
          </div>
          <div className="catalog-sort">
            <span style={{fontSize:13, color:'var(--ink-soft)'}}>Ordenar por</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="featured">Destacados</option>
              <option value="price-asc">Precio: menor a mayor</option>
              <option value="price-desc">Precio: mayor a menor</option>
              <option value="name">Nombre</option>
            </select>
          </div>
        </div>
        {activeChips.length > 0 && (
          <div className="chips">
            {activeChips.map(c => (
              <button key={c.k} className="chip" onClick={c.clear}>
                {c.dot && <span style={{display:'inline-block', width:10, height:10, borderRadius:999, background: c.dot}}></span>}
                {c.l} <Icon name="close" size={12} stroke={2.4} />
              </button>
            ))}
            <button className="chip chip-clear" onClick={() => { setCat('all'); setColors(new Set()); setMaxPrice(50000); }}>Limpiar todo</button>
          </div>
        )}
        <div className="catalog-grid">
          {filtered.map(p => <ProductCard key={p.id} p={p} />)}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { HomePage, CatalogPage });
