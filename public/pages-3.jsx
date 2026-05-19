// Page: Checkout, Custom print config, About, Contact, Footer
function CheckoutPage() {
  const { cart, cartSubtotal, go } = useApp();
  const [step, setStep] = useState(0);
  const [cp, setCp] = useState('');
  const [shipPick, setShipPick] = useState(null);
  const [pay, setPay] = useState('mp');
  const [mpOpen, setMpOpen] = useState(false);

  const ship = useMemo(() => {
    const q = SHIPPING(cp);
    if (!q) return null;
    return q.options.find(o => o.id === shipPick) || q.options[0];
  }, [cp, shipPick]);

  const total = cartSubtotal + (ship?.price || 0);
  const steps = [
    { l: 'Datos personales', n: '01' },
    { l: 'Envío', n: '02' },
    { l: 'Pago', n: '03' },
  ];

  if (cart.length === 0 && step < 3) {
    return (
      <div className="container" style={{padding: '80px 0', textAlign: 'center'}}>
        <h2 style={{fontFamily:'var(--t-display)', fontSize:28}}>No hay productos en tu carrito</h2>
        <p style={{color:'var(--ink-soft)'}}>Agregá productos antes de finalizar la compra.</p>
        <button className="btn btn-primary" onClick={() => go('catalog')}>Ir al catálogo</button>
      </div>
    );
  }

  if (step === 3) {
    return (
      <div className="container" style={{padding: '80px 0', maxWidth: 560, textAlign:'center'}}>
        <div style={{width:80, height:80, margin:'0 auto 20px', borderRadius:999, background:'var(--ok)', color:'white', display:'inline-flex', alignItems:'center', justifyContent:'center'}}>
          <Icon name="check" size={40} stroke={3} />
        </div>
        <h1 style={{fontFamily:'var(--t-display)', fontSize:36, margin:'0 0 8px'}}>¡Pedido confirmado!</h1>
        <p style={{color:'var(--ink-soft)', fontSize:16}}>Te enviamos un mail con los detalles. Tu pedido <strong style={{color:'var(--ink)', fontFamily:'var(--t-mono)'}}>#GLD-{Math.floor(Math.random()*9000+1000)}</strong> está en producción.</p>
        <div style={{marginTop:32}}>
          <button className="btn btn-primary" onClick={() => go('home')}>Volver al inicio</button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="crumbs">
        <a onClick={() => go('home')}>Inicio</a> / <span style={{color:'var(--ink)'}}>Checkout</span>
      </div>
      <div className="checkout">
        <div>
          <div className="steps">
            {steps.map((s,i) => (
              <div key={i} className={`step ${i===step?'on':''} ${i<step?'done':''}`}>
                <div className="step-n">{i<step ? <Icon name="check" size={14} stroke={3}/> : s.n}</div>
                <div>
                  <div className="step-l">Paso {i+1}</div>
                  <div className="step-t">{s.l}</div>
                </div>
              </div>
            ))}
          </div>

          {step === 0 && (
            <div className="form-block">
              <h3>Datos personales</h3>
              <div className="form-grid">
                <div className="field"><label>Nombre</label><input defaultValue="Lucía" /></div>
                <div className="field"><label>Apellido</label><input defaultValue="Martínez" /></div>
                <div className="field full"><label>Email</label><input type="email" defaultValue="lucia@ejemplo.com" /></div>
                <div className="field"><label>Teléfono</label><input defaultValue="+54 11 5555 5555" /></div>
                <div className="field"><label>DNI</label><input defaultValue="35.555.123" /></div>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="form-block">
              <h3>Dirección de envío</h3>
              <div className="form-grid">
                <div className="field full"><label>Calle y número</label><input defaultValue="Av. Corrientes 1234" /></div>
                <div className="field"><label>Piso / Depto</label><input defaultValue="3 B" /></div>
                <div className="field"><label>Código postal</label><input value={cp} placeholder="1414" onChange={(e) => setCp(e.target.value.replace(/\D/g,'').slice(0,4))} /></div>
                <div className="field"><label>Ciudad</label><input defaultValue="Buenos Aires" /></div>
                <div className="field"><label>Provincia</label>
                  <select defaultValue="caba">
                    <option value="caba">CABA</option><option>Buenos Aires</option><option>Córdoba</option><option>Santa Fe</option><option>Mendoza</option>
                  </select>
                </div>
                <div className="field full"><label>Indicaciones (opcional)</label><textarea rows={2} placeholder="Timbre, referencia, etc." /></div>
              </div>
              {cp && SHIPPING(cp) && (
                <div style={{marginTop:18}}>
                  <h3 style={{fontSize:15, marginBottom:10}}>Método de envío · {SHIPPING(cp).zone}</h3>
                  <div className="ship-opts">
                    {SHIPPING(cp).options.map(o => (
                      <div key={o.id} className={`ship-opt ${(shipPick||SHIPPING(cp).options[0].id)===o.id?'on':''}`} onClick={() => setShipPick(o.id)}>
                        <div><div className="name">{o.name}</div><div className="eta">{o.eta}</div></div>
                        <div className="price">{fmt(o.price)}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {step === 2 && (
            <div className="form-block">
              <h3>Método de pago</h3>
              <div className="pay-options">
                <div className={`pay-option ${pay==='mp'?'on':''}`} onClick={() => setPay('mp')}>
                  <div className="icon" style={{background:'#00b1ea22', color:'#009ee3'}}><strong style={{fontFamily:'var(--t-display)'}}>MP</strong></div>
                  <div style={{flex:1}}>
                    <div className="name">Mercado Pago</div>
                    <div className="desc">Tarjeta crédito, débito, efectivo o saldo. Hasta 3 cuotas sin interés.</div>
                  </div>
                  {pay==='mp' && <Icon name="check" size={20} stroke={3} />}
                </div>
                <div className={`pay-option ${pay==='card'?'on':''}`} onClick={() => setPay('card')}>
                  <div className="icon"><Icon name="file" size={20} /></div>
                  <div style={{flex:1}}>
                    <div className="name">Tarjeta de crédito o débito</div>
                    <div className="desc">Visa, Mastercard, American Express.</div>
                  </div>
                  {pay==='card' && <Icon name="check" size={20} stroke={3} />}
                </div>
                <div className={`pay-option ${pay==='transfer'?'on':''}`} onClick={() => setPay('transfer')}>
                  <div className="icon"><Icon name="box" size={20} /></div>
                  <div style={{flex:1}}>
                    <div className="name">Transferencia bancaria</div>
                    <div className="desc">10% de descuento. Te enviamos el CBU al confirmar.</div>
                  </div>
                  {pay==='transfer' && <Icon name="check" size={20} stroke={3} />}
                </div>
              </div>
            </div>
          )}

          {step === 2 && pay === 'mp' && (
            <div className="mp-banner">
              <div className="mp-banner-logo">MP</div>
              <div style={{flex:1}}>
                <h4>Pagá con Mercado Pago</h4>
                <p>Tarjetas, débito, efectivo o saldo MP. Hasta 12 cuotas según tu tarjeta.</p>
              </div>
            </div>
          )}
          {step === 2 && pay === 'mp' && (
            <div className="form-block">
              <h3>Cuotas disponibles</h3>
              <div className="mp-installments">
                <div className="mp-cuota best"><div className="lab">Recomendado</div><strong>3x sin interés</strong>de {fmt(Math.round(total/3))}</div>
                <div className="mp-cuota"><div className="lab">6 cuotas</div><strong>{fmt(Math.round(total/6*1.18))}</strong>con interés</div>
                <div className="mp-cuota"><div className="lab">12 cuotas</div><strong>{fmt(Math.round(total/12*1.32))}</strong>con interés</div>
              </div>
            </div>
          )}

          <div style={{display:'flex', gap:10, marginTop:20, justifyContent:'space-between'}}>
            <button className="btn btn-ghost" onClick={() => step > 0 ? setStep(step-1) : go('home')}>← Atrás</button>
            {step === 2 && pay === 'mp' ? (
              <button className="mp-btn" onClick={async () => {
                if (window.GLOD_CONFIG?.MODE === 'live') {
                  // 🔴 LIVE — llama al backend real
                  try {
                    const r = await fetch((window.GLOD_CONFIG.API_BASE || '') + '/api/create-preference', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({
                        items: cart.map(l => ({
                          id: l.product.id,
                          name: l.product.name,
                          price: l.product.price,
                          qty: l.qty,
                          category: l.product.cat,
                          description: `${l.product.name} - ${l.material}`,
                        })),
                        payer: { email: 'cliente@ejemplo.com' }, // tomar de los inputs del form
                        shipping: ship ? { name: ship.name, price: ship.price } : null,
                      }),
                    });
                    if (!r.ok) throw new Error('No se pudo iniciar el pago');
                    const { init_point, sandbox_init_point } = await r.json();
                    window.location.href = init_point || sandbox_init_point;
                  } catch (err) {
                    alert('Error al iniciar el pago: ' + err.message);
                  }
                } else {
                  // 🟢 DEMO — abre modal simulado
                  setMpOpen(true);
                }
              }}>
                <div className="mp-banner-logo" style={{width:32, height:22, fontSize:9}}>MP</div>
                Pagar {fmt(total)} con Mercado Pago
              </button>
            ) : (
              <button className="btn btn-primary btn-lg" onClick={() => setStep(step+1)}>
                {step === 2 ? 'Confirmar y pagar' : 'Continuar'} <Icon name="arrow" size={16} />
              </button>
            )}
          </div>
          <MPModal open={mpOpen} onClose={() => { setMpOpen(false); setStep(3); }} total={total} />
        </div>

        <aside className="summary">
          <h3>Resumen del pedido</h3>
          {cart.map(l => (
            <div key={l.key} className="summary-line">
              <div className={`summary-line-art ${l.product.bg}`} style={{display:'flex', alignItems:'center', justifyContent:'center'}}>
                <div style={{transform:'scale(0.4)'}}><LampSVG shape={l.product.shape} color={l.color} /></div>
              </div>
              <div>
                <div className="summary-line-name">{l.product.name}</div>
                <div className="summary-line-meta">{l.material} · x{l.qty}</div>
              </div>
              <div className="summary-line-price">{fmt(l.product.price * l.qty)}</div>
            </div>
          ))}
          <div className="totals" style={{marginTop:14}}>
            <div className="ln"><span>Subtotal</span><span>{fmt(cartSubtotal)}</span></div>
            <div className="ln"><span>Envío</span><span>{ship ? fmt(ship.price) : 'A calcular'}</span></div>
            {pay === 'transfer' && <div className="ln" style={{color:'var(--ok)'}}><span>Descuento (10%)</span><span>-{fmt(Math.round(cartSubtotal*0.1))}</span></div>}
            <div className="ln total"><span>Total</span><span>{fmt(pay==='transfer' ? total - Math.round(cartSubtotal*0.1) : total)}</span></div>
          </div>
        </aside>
      </div>
    </div>
  );
}

// ---------------- CUSTOM PRINT CONFIG ----------------
function ConfigPage() {
  const { addToCart, go } = useApp();
  const [file, setFile] = useState(null);
  const [drag, setDrag] = useState(false);
  const [material, setMaterial] = useState('pla');
  const [color, setColor] = useState('#0a1f4d');
  const [quality, setQuality] = useState('0.2');
  const [infill, setInfill] = useState(20);
  const [qty, setQty] = useState(1);

  const onUpload = (f) => {
    if (!f) return;
    setFile({ name: f.name || 'modelo.stl', size: f.size || 42300, vol: 42.3 });
  };

  const mat = MATERIALS.find(m => m.id === material);
  const baseTime = file ? 5.2 : 0;
  const mult = mat?.mult || 1;
  const qualMult = quality === '0.1' ? 1.6 : quality === '0.3' ? 0.7 : 1.0;
  const infillMult = 0.6 + (infill / 100) * 0.8;
  const time = baseTime * qualMult * infillMult;
  const matCost = file ? Math.round(80 * (file.vol || 42) * mult) : 0;
  const machineCost = file ? Math.round(time * 800) : 0;
  const subtotal = matCost + machineCost;
  const total = subtotal * qty;

  return (
    <div className="container">
      <div className="crumbs">
        <a onClick={() => go('home')}>Inicio</a> / <span style={{color:'var(--ink)'}}>Impresión a pedido</span>
      </div>
      <div style={{padding:'12px 0 28px'}}>
        <span className="eyebrow">Servicio · STL · OBJ · 3MF · STEP</span>
        <h1 style={{fontFamily:'var(--t-display)', fontSize:42, letterSpacing:'-0.01em', margin:'14px 0 8px'}}>Imprimí lo que necesites en 3D</h1>
        <p style={{color:'var(--ink-soft)', fontSize:16, maxWidth:640}}>Subí tu archivo, elegí material y color. Te damos cotización al instante y producimos en 24 a 72 hs.</p>
      </div>
      <div className="config">
        <div>
          <div
            className={`upload-zone ${drag?'drag':''} ${file?'has-file':''}`}
            onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
            onDragLeave={() => setDrag(false)}
            onDrop={(e) => { e.preventDefault(); setDrag(false); onUpload(e.dataTransfer.files[0]); }}
            onClick={() => !file && onUpload({ name: 'mi-modelo.stl', size: 1245000 })}
          >
            {file ? (
              <div className="file-card">
                <div className="ico"><Icon name="file" size={24} /></div>
                <div>
                  <div className="nm">{file.name}</div>
                  <div className="mt">{(file.size/1024).toFixed(0)} KB · Volumen {file.vol} cm³</div>
                </div>
                <button className="btn btn-ghost btn-sm" onClick={(e) => { e.stopPropagation(); setFile(null); }}>Cambiar</button>
              </div>
            ) : (
              <>
                <div className="ico"><Icon name="upload" size={24} /></div>
                <h3>Arrastrá tu archivo o hacé click</h3>
                <p>Formatos aceptados: STL, OBJ, 3MF, STEP · Hasta 50 MB</p>
              </>
            )}
          </div>

          <div className="form-block" style={{marginTop:20}}>
            <div className="config-section" style={{paddingTop:0, borderTop:0, marginTop:0}}>
              <h4>Material</h4>
              <div className="material-grid">
                {MATERIALS.map(m => (
                  <div key={m.id} className={`material ${material===m.id?'on':''}`} onClick={() => setMaterial(m.id)}>
                    <div className="nm">{m.nm}</div>
                    <div className="ds">{m.ds}</div>
                    <div className="pr">×{m.mult.toFixed(1)} costo</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="config-section">
              <h4>Color</h4>
              <div className="color-pick-grid">
                {FILAMENT_COLORS.map(c => (
                  <div key={c.hex} className={`opt-color ${color===c.hex?'on':''}`} style={{background: c.hex}} title={c.nm} onClick={() => setColor(c.hex)} />
                ))}
              </div>
            </div>
            <div className="config-section">
              <h4>Calidad de impresión</h4>
              <div className="opt-row">
                {[
                  { id: '0.3', l: 'Borrador 0.3 mm', d: 'Más rápido' },
                  { id: '0.2', l: 'Estándar 0.2 mm', d: 'Recomendado' },
                  { id: '0.1', l: 'Detalle 0.1 mm', d: 'Más fino' },
                ].map(q => (
                  <div key={q.id} className={`opt-pill ${quality===q.id?'on':''}`} onClick={() => setQuality(q.id)}>
                    {q.l}
                  </div>
                ))}
              </div>
            </div>
            <div className="config-section">
              <h4>Relleno: {infill}%</h4>
              <input type="range" className="range" min="10" max="100" step="5" value={infill} onChange={(e) => setInfill(+e.target.value)} />
              <div className="range-vals"><span>Liviano</span><span>Sólido</span></div>
            </div>
            <div className="config-section">
              <h4>Cantidad</h4>
              <div className="qty">
                <button onClick={() => setQty(Math.max(1, qty-1))}><Icon name="minus" size={14}/></button>
                <input value={qty} readOnly />
                <button onClick={() => setQty(qty+1)}><Icon name="plus" size={14}/></button>
              </div>
            </div>
          </div>
        </div>

        <aside className="quote">
          <h3>Cotización en vivo</h3>
          {!file ? (
            <p style={{color:'var(--ink-soft)', fontSize:14}}>Subí un archivo para ver la cotización al instante.</p>
          ) : (
            <>
              <div className="quote-row"><span>Material ({mat.nm})</span><span className="v">{fmt(matCost)}</span></div>
              <div className="quote-row"><span>Tiempo de máquina</span><span className="v">{time.toFixed(1)} h</span></div>
              <div className="quote-row"><span>Costo de máquina</span><span className="v">{fmt(machineCost)}</span></div>
              <div className="quote-row"><span>Cantidad</span><span className="v">×{qty}</span></div>
              <div className="quote-row total"><span>Total</span><span className="v">{fmt(total)}</span></div>
              <div style={{marginTop:14, padding:'10px 12px', background:'var(--accent-soft)', color:'var(--accent)', borderRadius:8, fontSize:12, fontFamily:'var(--t-mono)'}}>
                ⏱ Producción estimada: 1–3 días hábiles
              </div>
              <button className="btn btn-accent btn-lg btn-block" style={{marginTop:14}} onClick={() => {
                addToCart({ id: 'custom-'+Date.now(), name: 'Impresión personalizada', catLabel: 'A pedido', price: total, bg: 'card-art-bg-2', shape: 'organizer', colors:[color] }, { color, material: mat.nm, qty: 1 });
              }}>Agregar al carrito</button>
              <button className="btn btn-ghost btn-block" style={{marginTop:8}}>Pedir asesoramiento</button>
            </>
          )}
        </aside>
      </div>
    </div>
  );
}

// ---------------- ABOUT ----------------
function AboutPage() {
  return (
    <div className="container">
      <div className="about">
        <div>
          <span className="eyebrow">Nuestra historia</span>
          <h1>Diseñamos e imprimimos en 3D desde nuestro taller en CABA.</h1>
          <p>GLÖD nació en 2022 con una premisa simple: producir objetos hermosos y útiles localmente, aprovechando la flexibilidad de la impresión 3D. Hoy operamos cuatro impresoras Bambu Lab y trabajamos con clientes de todo el país — desde particulares que quieren una lámpara única hasta estudios de arquitectura que necesitan prototipos rápidos.</p>
          <p>Cada pieza pasa por un control de calidad antes de embalarse. Si algo no cumple con el estándar, lo reimprimimos sin costo.</p>
          <div className="about-stats">
            <div><div className="n">+1.200</div><div className="l">Pedidos</div></div>
            <div><div className="n">23</div><div className="l">Provincias</div></div>
            <div><div className="n">4.9★</div><div className="l">Calificación</div></div>
          </div>
        </div>
        <div className="about-art">
          <div style={{position:'absolute', inset:0, display:'flex', alignItems:'center', justifyContent:'center'}}>
            <Logo size={200} />
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------- CONTACT ----------------
function ContactPage() {
  return (
    <div className="container">
      <div style={{padding:'40px 0 12px'}}>
        <span className="eyebrow">Estamos para ayudarte</span>
        <h1 style={{fontFamily:'var(--t-display)', fontSize:42, letterSpacing:'-0.01em', margin:'14px 0 8px'}}>Contacto</h1>
        <p style={{color:'var(--ink-soft)', fontSize:16, maxWidth:560}}>Respondemos consultas de lunes a viernes de 10 a 18 hs. Para presupuestos personalizados, usá la sección "Impresión a pedido".</p>
      </div>
      <div className="contact-grid">
        <div className="contact-card">
          <div className="ico"><Icon name="whatsapp" /></div>
          <h4>WhatsApp</h4>
          <p>Atención rápida</p>
          <div className="v">+54 11 5555-3D3D</div>
        </div>
        <div className="contact-card">
          <div className="ico"><Icon name="mail" /></div>
          <h4>Email</h4>
          <p>Consultas y ventas</p>
          <div className="v">hola@glod3d.com.ar</div>
        </div>
        <div className="contact-card">
          <div className="ico"><Icon name="instagram" /></div>
          <h4>Instagram</h4>
          <p>Seguinos para ver lo nuevo</p>
          <div className="v">@glod.3d</div>
        </div>
        <div className="contact-card">
          <div className="ico"><Icon name="pin" /></div>
          <h4>Taller</h4>
          <p>Solo con cita previa</p>
          <div className="v">Villa Crespo, CABA</div>
        </div>
        <div className="contact-card">
          <div className="ico"><Icon name="phone" /></div>
          <h4>Teléfono</h4>
          <p>Lun a Vie 10–18 hs</p>
          <div className="v">(011) 5555-3D3D</div>
        </div>
        <div className="contact-card">
          <div className="ico"><Icon name="truck" /></div>
          <h4>Envíos</h4>
          <p>Andreani · Correo Argentino</p>
          <div className="v">Todo el país</div>
        </div>
      </div>
    </div>
  );
}

// ---------------- FOOTER ----------------
function Footer() {
  const { go } = useApp();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">GLÖD</div>
            <div className="footer-brand-sub">Diseño e impresión 3D desde nuestro taller en CABA. Envíos a toda Argentina.</div>
          </div>
          <div>
            <h5>Tienda</h5>
            <ul>
              <li><a onClick={() => go('catalog', { filter: 'lamparas' })}>Lámparas</a></li>
              <li><a onClick={() => go('catalog', { filter: 'figuras' })}>Figuras y deco</a></li>
              <li><a onClick={() => go('config')}>Impresión a pedido</a></li>
              <li><a onClick={() => go('catalog')}>Todos los productos</a></li>
            </ul>
          </div>
          <div>
            <h5>Ayuda</h5>
            <ul>
              <li><a>Envíos y entregas</a></li>
              <li><a>Cambios y devoluciones</a></li>
              <li><a>Garantía</a></li>
              <li><a>Preguntas frecuentes</a></li>
              <li><a onClick={() => go('domain')}>Cómo subir tu sitio</a></li>
            </ul>
          </div>
          <div>
            <h5>Contacto</h5>
            <ul>
              <li><a onClick={() => go('contact')}>+54 11 5555-3D3D</a></li>
              <li><a onClick={() => go('contact')}>hola@glod3d.com.ar</a></li>
              <li><a onClick={() => go('contact')}>@glod.3d</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bot">
          <div>© 2026 GLÖD 3D Prints · Hecho en Argentina</div>
          <div className="pay-row">
            <span className="pay-chip">Mercado Pago</span>
            <span className="pay-chip">Visa</span>
            <span className="pay-chip">Mastercard</span>
            <span className="pay-chip">Amex</span>
            <span className="pay-chip">Transferencia</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ---------------- MAIN ----------------
function App() {
  return (
    <AppProvider>
      <Nav />
      <RouteOutlet />
      <Footer />
      <CartDrawer />
    </AppProvider>
  );
}

function RouteOutlet() {
  const { route } = useApp();
  switch (route.page) {
    case 'home': return <HomePage />;
    case 'catalog': return <CatalogPage />;
    case 'product': return <ProductPage />;
    case 'config': return <ConfigPage />;
    case 'about': return <AboutPage />;
    case 'contact': return <ContactPage />;
    case 'checkout': return <CheckoutPage />;
    case 'reviews': return <div><ReviewsSection /></div>;
    case 'domain': return <DomainPage />;
    default: return <HomePage />;
  }
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
