// Reviews + Domain guide + Mercado Pago modal

function ReviewsSection({ compact = false }) {
  const list = compact ? REVIEWS.slice(0, 3) : REVIEWS;
  const avg = (REVIEWS.reduce((s,r) => s+r.stars, 0) / REVIEWS.length).toFixed(1);
  const dist = [5,4,3,2,1].map(n => ({ n, c: REVIEWS.filter(r => r.stars === n).length }));
  return (
    <section className="section" style={{paddingTop: compact ? 0 : 72}}>
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Reseñas verificadas</span>
            <h2 style={{marginTop: 12}}>Lo que dicen nuestros clientes</h2>
            <p>Reseñas reales de personas que recibieron sus productos.</p>
          </div>
        </div>
        {!compact && (
          <div className="reviews-summary">
            <div className="reviews-score">
              <div className="num">{avg}</div>
              <div className="stars-big">{'★'.repeat(Math.round(+avg))}</div>
              <div className="total">{REVIEWS.length} reseñas verificadas</div>
            </div>
            <div className="reviews-bars">
              {dist.map(d => (
                <div key={d.n} className="reviews-bar-row">
                  <span style={{fontFamily:'var(--t-mono)', fontSize:12}}>{d.n}★</span>
                  <div className="reviews-bar"><div className="reviews-bar-fill" style={{width: `${(d.c/REVIEWS.length)*100}%`}}/></div>
                  <span style={{textAlign:'right', fontFamily:'var(--t-mono)', fontSize:12, color:'var(--ink-soft)'}}>{d.c}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        <div className="reviews-grid">
          {list.map(r => (
            <div className="review-card" key={r.id}>
              <div className="review-head">
                <div className="review-avatar">{r.name[0]}</div>
                <div style={{flex:1}}>
                  <div className="review-name">{r.name}</div>
                  <div className="review-loc">{r.loc}</div>
                </div>
                <div className="review-stars">{'★'.repeat(r.stars)}</div>
              </div>
              <div className="review-text">"{r.text}"</div>
              <div className="review-meta">
                <span>{r.product}</span>
                <span className="review-verified"><Icon name="check" size={12} stroke={3}/> Compra verificada</span>
              </div>
              <div style={{fontSize:11, color:'var(--ink-soft)', fontFamily:'var(--t-mono)', textTransform:'uppercase', letterSpacing:'0.1em'}}>{r.date}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MPModal({ open, onClose, total }) {
  const [phase, setPhase] = useState('redirect');
  useEffect(() => {
    if (!open) return;
    setPhase('redirect');
    const t1 = setTimeout(() => setPhase('processing'), 1500);
    const t2 = setTimeout(() => setPhase('success'), 3500);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [open]);
  return (
    <div className={`mp-modal-overlay ${open?'on':''}`} onClick={onClose}>
      <div className="mp-modal" onClick={e => e.stopPropagation()}>
        {phase === 'redirect' && (<>
          <div className="mp-loader"></div>
          <h3 style={{fontFamily:'var(--t-display)', fontSize:22, margin:'0 0 8px'}}>Redirigiendo a Mercado Pago…</h3>
          <p style={{color:'var(--ink-soft)'}}>Te estamos llevando al checkout seguro de Mercado Pago.</p>
        </>)}
        {phase === 'processing' && (<>
          <div style={{width:64, height:64, margin:'0 auto 20px', borderRadius:14, background:'#009ee3', color:'white', display:'inline-flex', alignItems:'center', justifyContent:'center', fontFamily:'var(--t-display)', fontWeight:800, fontSize:14}}>MP</div>
          <h3 style={{fontFamily:'var(--t-display)', fontSize:22, margin:'0 0 8px'}}>Procesando pago de {fmt(total)}</h3>
          <p style={{color:'var(--ink-soft)'}}>Confirmando con tu medio de pago…</p>
        </>)}
        {phase === 'success' && (<>
          <div style={{width:80, height:80, margin:'0 auto 20px', borderRadius:999, background:'var(--ok)', color:'white', display:'inline-flex', alignItems:'center', justifyContent:'center'}}><Icon name="check" size={40} stroke={3}/></div>
          <h3 style={{fontFamily:'var(--t-display)', fontSize:24, margin:'0 0 8px'}}>¡Pago aprobado!</h3>
          <p style={{color:'var(--ink-soft)'}}>Mercado Pago aprobó el pago. Te enviamos el comprobante por email.</p>
          <button className="btn btn-primary" style={{marginTop:20}} onClick={onClose}>Ver mi pedido</button>
        </>)}
      </div>
    </div>
  );
}

function DomainPage() {
  return (
    <div className="container">
      <div className="crumbs">
        <a onClick={() => useApp().go('home')}>Inicio</a> / <span style={{color:'var(--ink)'}}>Cómo subir tu sitio</span>
      </div>
      <div className="domain-hero">
        <span className="eyebrow" style={{background:'rgba(255,255,255,0.15)', color:'white'}}>Guía paso a paso</span>
        <h1>Cómo conseguir tu dominio<br/>y subir GLÖD a internet</h1>
        <p>Todo lo que necesitás saber para tener tu tienda online en glod3d.com.ar — registro de dominio, hosting y publicación.</p>
        <div className="url-mock"><span className="lock">🔒</span> https://www.glod3d.com.ar</div>
      </div>

      <h2 style={{fontFamily:'var(--t-display)', fontSize:30, margin:'40px 0 8px'}}>3 pasos para estar online</h2>
      <p style={{color:'var(--ink-soft)', marginBottom:8}}>Desde cero hasta tu sitio publicado en menos de una hora.</p>
      <div className="domain-steps">
        <div className="domain-step">
          <div className="step-num">1</div>
          <h3>Registrar el dominio</h3>
          <p>Para un .com.ar registrate gratis en <strong>NIC.ar</strong> con tu CUIL/CUIT mediante AFIP. Costo ≈ $2.700/año. Para .com o .store usá Namecheap o GoDaddy (USD 12–15/año).</p>
        </div>
        <div className="domain-step">
          <div className="step-num">2</div>
          <h3>Elegir hosting</h3>
          <p>Opciones simples y gratis para empezar: <strong>Vercel</strong>, <strong>Netlify</strong> o <strong>Cloudflare Pages</strong>. Si querés una tienda completa con backend, <strong>Tiendanube</strong> ($USD 13/mes) ya trae checkout y MP integrados.</p>
        </div>
        <div className="domain-step">
          <div className="step-num">3</div>
          <h3>Conectar dominio</h3>
          <p>En NIC.ar configurá los DNS apuntando a tu hosting (cname o A record). Tarda 1–24 hs en propagarse. Después activás SSL (HTTPS gratis con Let's Encrypt o Cloudflare).</p>
        </div>
      </div>

      <h2 style={{fontFamily:'var(--t-display)', fontSize:30, margin:'48px 0 16px'}}>Proveedores recomendados</h2>
      <div className="providers">
        <div className="provider">
          <div className="provider-head">
            <div className="provider-logo">.AR</div>
            <div style={{flex:1}}><h4>NIC.ar</h4><div className="tag">Dominio oficial</div></div>
            <span className="pill">Recomendado</span>
          </div>
          <div className="price">$2.700 <small>/ año</small></div>
          <ul>
            <li>Registro de .com.ar / .ar oficial</li>
            <li>Validación con CUIL por AFIP</li>
            <li>Renovación anual sencilla</li>
            <li>Es el único registrador oficial argentino</li>
          </ul>
        </div>
        <div className="provider">
          <div className="provider-head">
            <div className="provider-logo" style={{background:'#000'}}>▲V</div>
            <div style={{flex:1}}><h4>Vercel</h4><div className="tag">Hosting estático</div></div>
            <span className="pill">Gratis</span>
          </div>
          <div className="price">USD 0 <small>/ mes (plan Hobby)</small></div>
          <ul>
            <li>Despliegue automático desde GitHub</li>
            <li>HTTPS gratis y CDN global</li>
            <li>Dominio personalizado incluido</li>
            <li>Ideal si tu sitio es HTML/JS estático</li>
          </ul>
        </div>
        <div className="provider">
          <div className="provider-head">
            <div className="provider-logo" style={{background:'#1eaedb'}}>TN</div>
            <div style={{flex:1}}><h4>Tiendanube</h4><div className="tag">Plataforma e-commerce</div></div>
            <span className="pill">Más completa</span>
          </div>
          <div className="price">USD 13 <small>/ mes (plan Inicial)</small></div>
          <ul>
            <li>Checkout y carrito sin programar</li>
            <li>Mercado Pago, Andreani y Correo integrados</li>
            <li>Panel admin para cargar productos</li>
            <li>Comisión 0% sobre las ventas</li>
          </ul>
        </div>
        <div className="provider">
          <div className="provider-head">
            <div className="provider-logo" style={{background:'#f48120'}}>CF</div>
            <div style={{flex:1}}><h4>Cloudflare Pages</h4><div className="tag">Hosting + CDN</div></div>
            <span className="pill">Gratis</span>
          </div>
          <div className="price">USD 0 <small>/ mes</small></div>
          <ul>
            <li>500 deploys mensuales gratis</li>
            <li>Ancho de banda ilimitado</li>
            <li>SSL automático en todos los dominios</li>
            <li>Protección DDoS incluida</li>
          </ul>
        </div>
      </div>

      <h2 style={{fontFamily:'var(--t-display)', fontSize:30, margin:'48px 0 16px'}}>Costo total estimado</h2>
      <div className="cost-table">
        <div className="cost-row head"><span>Concepto</span><span style={{textAlign:'right'}}>Mensual</span><span style={{textAlign:'right'}}>Anual</span></div>
        <div className="cost-row"><span>Dominio .com.ar (NIC.ar)</span><span className="v">—</span><span className="v">$2.700</span></div>
        <div className="cost-row"><span>Hosting (Vercel / Cloudflare)</span><span className="v">$0</span><span className="v">$0</span></div>
        <div className="cost-row"><span>SSL / HTTPS</span><span className="v">$0</span><span className="v">$0</span></div>
        <div className="cost-row"><span>Mercado Pago (cuenta)</span><span className="v">$0</span><span className="v">$0*</span></div>
        <div className="cost-row"><span>Total mínimo viable</span><span className="v">$0</span><span className="v">$2.700</span></div>
      </div>
      <p style={{color:'var(--ink-soft)', fontSize:13, marginTop:8}}>* Mercado Pago cobra una comisión por venta procesada (≈ 6,29% + IVA), no una mensualidad. Si optás por Tiendanube, sumar USD 13/mes (≈ $13.000 ARS).</p>

      <div className="cta-band" style={{marginTop:48}}>
        <div>
          <h2 style={{color:'white'}}>¿Querés que lo subamos por vos?</h2>
          <p>Te ayudamos con el registro del dominio, hosting, conexión y configuración de Mercado Pago. Setup llave en mano en 48 hs.</p>
          <button className="btn btn-accent btn-lg" style={{background:'white', color:'var(--primary)'}} onClick={() => useApp().go('contact')}>Pedir presupuesto <Icon name="arrow" size={16}/></button>
        </div>
        <div className="right">
          <div className="cta-mock">
            <div className="ln"><span className="k">Dominio</span><span className="v">glod3d.com.ar</span></div>
            <div className="ln"><span className="k">Hosting</span><span className="v">Vercel Pro</span></div>
            <div className="ln"><span className="k">SSL</span><span className="v">Activo</span></div>
            <div className="ln"><span className="k">MP</span><span className="v">Conectado</span></div>
            <div className="ln"><span className="k">Setup</span><span className="v">$45.000 ARS único</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { ReviewsSection, MPModal, DomainPage });
