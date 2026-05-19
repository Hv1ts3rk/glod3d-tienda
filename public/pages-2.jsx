// Page: Product Detail
function ProductPage() {
  const { route, go, addToCart, flyTo } = useApp();
  const p = PRODUCTS.find(x => x.id === route.id) || PRODUCTS[0];
  const [color, setColor] = useState(p.colors[0]);
  const [material, setMaterial] = useState('PLA');
  const [qty, setQty] = useState(1);
  const [thumb, setThumb] = useState(0);
  const artRef = useRef(null);
  const related = PRODUCTS.filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 4);

  return (
    <div className="container">
      <div className="crumbs">
        <a onClick={() => go('home')}>Inicio</a> / <a onClick={() => go('catalog')}>Productos</a> / <a onClick={() => go('catalog', { filter: p.cat })}>{p.catLabel}</a> / <span style={{color:'var(--ink)'}}>{p.name}</span>
      </div>
      <div className="detail">
        <div className="detail-gallery">
          <div className="detail-thumbs">
            {[0,1,2,3].map(i => (
              <div key={i} className={`detail-thumb ${thumb===i?'on':''} ${p.bg}`} onClick={() => setThumb(i)}>
                <div style={{transform:'scale(0.6)'}}><LampSVG shape={p.shape} color={color} /></div>
              </div>
            ))}
          </div>
          <div className={`detail-main ${p.bg}`} ref={artRef}>
            <LampSVG shape={p.shape} color={color} />
          </div>
        </div>
        <div className="detail-info">
          <div className="cat">{p.catLabel}</div>
          <h1>{p.name}</h1>
          <div className="detail-rating"><Stars n={4.5} /> 4.8 · 47 reseñas · <span style={{color:'var(--ok)'}}>● En stock</span></div>
          <div className="detail-price-row">
            <div className="detail-price">{fmt(p.price * qty)}</div>
            <div className="detail-installments">o 3 cuotas sin interés de {fmt(Math.round(p.price/3))}</div>
          </div>
          <p className="detail-desc">{p.desc}</p>

          <div className="opt-block">
            <div className="opt-label"><span>Color</span><span style={{color:'var(--ink)'}}>{FILAMENT_COLORS.find(c=>c.hex===color)?.nm || ''}</span></div>
            <div className="opt-row">
              {p.colors.map(c => (
                <div key={c} className={`opt-color ${color===c?'on':''}`} style={{background: c}} onClick={() => setColor(c)} />
              ))}
            </div>
          </div>

          <div className="opt-block">
            <div className="opt-label"><span>Material</span></div>
            <div className="opt-row">
              {['PLA','PLA Silk','PETG'].map(m => (
                <div key={m} className={`opt-pill ${material===m?'on':''}`} onClick={() => setMaterial(m)}>{m}</div>
              ))}
            </div>
          </div>

          <div className="opt-block">
            <div className="opt-label"><span>Cantidad</span></div>
            <div className="qty">
              <button onClick={() => setQty(Math.max(1, qty-1))}><Icon name="minus" size={14}/></button>
              <input value={qty} readOnly />
              <button onClick={() => setQty(qty+1)}><Icon name="plus" size={14}/></button>
            </div>
          </div>

          <div className="detail-cta">
            <button className="btn btn-primary btn-lg" style={{flex:1}} onClick={() => { flyTo(artRef.current); addToCart(p, { color, material, qty }); }}>
              <Icon name="cart" size={16} /> Agregar al carrito
            </button>
            <button className="btn btn-ghost btn-lg"><Icon name="heart" size={16} /></button>
          </div>

          <div className="specs">
            {Object.entries(p.specs).map(([k,v]) => (
              <div key={k} className="specs-row"><span className="k">{k}</span><span className="v">{v}</span></div>
            ))}
          </div>
        </div>
      </div>

      <section className="section" style={{padding: '40px 0 64px'}}>
        <div className="section-head"><div><h2>Productos relacionados</h2></div></div>
        <div className="grid-products">
          {related.map(p => <ProductCard key={p.id} p={p} />)}
        </div>
      </section>
    </div>
  );
}

// ---------------- CART DRAWER ----------------
function CartDrawer() {
  const { drawerOpen, setDrawerOpen, cart, cartSubtotal, updateQty, removeLine, go } = useApp();
  const [cp, setCp] = useState('');
  const [shipQuote, setShipQuote] = useState(null);
  const [shipPick, setShipPick] = useState(null);

  const calc = async () => {
    if (window.GLOD_CONFIG?.MODE === 'live') {
      try {
        const r = await fetch((window.GLOD_CONFIG.API_BASE || '') + '/api/cotizar-envio', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            cp,
            items: cart.map(l => ({ id: l.product.id, qty: l.qty, weight: 500, volume: 2000 })),
          }),
        });
        const q = await r.json();
        setShipQuote(q);
        if (q?.options?.length) setShipPick(q.options[0].id);
        return;
      } catch (err) {
        console.warn('Backend no disponible, usando tabla simulada:', err);
      }
    }
    const q = SHIPPING(cp);
    setShipQuote(q);
    if (q && q.options.length) setShipPick(q.options[0].id);
  };

  const ship = shipQuote && shipPick ? shipQuote.options.find(o => o.id === shipPick) : null;
  const total = cartSubtotal + (ship?.price || 0);

  return (
    <>
      <div className={`drawer-veil ${drawerOpen?'on':''}`} onClick={() => setDrawerOpen(false)} />
      <aside className={`drawer ${drawerOpen?'on':''}`}>
        <div className="drawer-head">
          <h3>Tu carrito ({cart.length})</h3>
          <button className="icon-btn" onClick={() => setDrawerOpen(false)}><Icon name="close" /></button>
        </div>
        <div className="drawer-body">
          {cart.length === 0 ? (
            <div style={{textAlign:'center', padding:'40px 0', color:'var(--ink-soft)'}}>
              <div style={{width:64, height:64, margin:'0 auto 14px', borderRadius:999, background:'var(--bg-2)', display:'inline-flex', alignItems:'center', justifyContent:'center'}}>
                <Icon name="cart" size={28} />
              </div>
              <p>Tu carrito está vacío</p>
              <button className="btn btn-primary" onClick={() => { setDrawerOpen(false); go('catalog'); }}>Ver catálogo</button>
            </div>
          ) : (
            <>
              {cart.map(l => (
                <div key={l.key} className="cart-line">
                  <div className={`cart-line-art ${l.product.bg}`}>
                    <div style={{transform:'scale(0.5)'}}><LampSVG shape={l.product.shape} color={l.color} /></div>
                  </div>
                  <div>
                    <div className="cart-line-name">{l.product.name}</div>
                    <div className="cart-line-meta">{l.material} · <span style={{display:'inline-block', width:8, height:8, borderRadius:99, background:l.color, verticalAlign:'middle'}}></span></div>
                    <div className="cart-line-bot">
                      <div className="qty" style={{transform:'scale(0.85)', transformOrigin:'left'}}>
                        <button onClick={() => updateQty(l.key, l.qty-1)}><Icon name="minus" size={12}/></button>
                        <input value={l.qty} readOnly />
                        <button onClick={() => updateQty(l.key, l.qty+1)}><Icon name="plus" size={12}/></button>
                      </div>
                      <button className="cart-line-rm" onClick={() => removeLine(l.key)}>Quitar</button>
                    </div>
                  </div>
                  <div className="cart-line-price">{fmt(l.product.price * l.qty)}</div>
                </div>
              ))}

              <div className="ship-calc">
                <h5>Calcular envío</h5>
                <div className="ship-calc-row">
                  <input placeholder="Código postal (ej: 1414)" value={cp} onChange={(e) => setCp(e.target.value.replace(/\D/g, '').slice(0,4))} />
                  <button className="btn btn-primary btn-sm" onClick={calc}>Calcular</button>
                </div>
                {shipQuote && (
                  <>
                    <div style={{fontSize:12, color:'var(--ink-soft)', marginTop:10, fontFamily:'var(--t-mono)', textTransform:'uppercase', letterSpacing:'0.1em'}}>Zona: {shipQuote.zone}</div>
                    <div className="ship-opts">
                      {shipQuote.options.map(o => (
                        <div key={o.id} className={`ship-opt ${shipPick===o.id?'on':''}`} onClick={() => setShipPick(o.id)}>
                          <div>
                            <div className="name">{o.name}</div>
                            <div className="eta">{o.eta}</div>
                          </div>
                          <div className="price">{fmt(o.price)}</div>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </>
          )}
        </div>
        {cart.length > 0 && (
          <div className="drawer-foot">
            <div className="totals">
              <div className="ln"><span>Subtotal</span><span>{fmt(cartSubtotal)}</span></div>
              <div className="ln"><span>Envío</span><span>{ship ? fmt(ship.price) : '—'}</span></div>
              <div className="ln total"><span>Total</span><span>{fmt(total)}</span></div>
            </div>
            <button className="btn btn-primary btn-lg btn-block" onClick={() => { setDrawerOpen(false); go('checkout'); }}>
              Finalizar compra <Icon name="arrow" size={16} />
            </button>
          </div>
        )}
      </aside>
    </>
  );
}

Object.assign(window, { ProductPage, CartDrawer });
