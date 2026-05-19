# GLÖD 3D Prints — Tienda

Tienda online con frontend estático (HTML + React vía CDN) y backend serverless en Vercel para Mercado Pago + cotización de envíos.

## 📁 Estructura del proyecto

```
glod3d-tienda/
│
├── public/                          ← Frontend (lo que se ve)
│   ├── index.html                   ← Página principal (single-page app)
│   ├── styles.css                   ← Estilos
│   ├── data.js                      ← Catálogo de productos
│   ├── components.jsx               ← Logo, íconos, SVGs reusables
│   ├── app-core.jsx                 ← Estado global, carrito, nav
│   ├── pages-1.jsx                  ← Home + Catálogo
│   ├── pages-2.jsx                  ← Detalle producto + Drawer carrito
│   ├── pages-3.jsx                  ← Checkout + Config + About + Contact
│   ├── pages-extra.jsx              ← Reseñas + Hosting/dominio
│   │
│   └── img/                         ← Fotos reales (cuando las tengas)
│       ├── productos/
│       │   ├── toad-frente.jpg
│       │   ├── toad-encendida.jpg
│       │   ├── laser-frente.jpg
│       │   └── ... (3-5 por producto)
│       ├── lifestyle/               ← Lámparas en ambientes
│       │   ├── toad-escritorio.jpg
│       │   ├── anemona-living.jpg
│       │   └── ...
│       └── brand/
│           ├── logo.svg
│           ├── logo-blanco.svg
│           ├── og-image.jpg         ← Para WhatsApp / redes
│           └── favicon.png
│
├── api/                             ← Backend serverless (Vercel Functions)
│   ├── create-preference.js         ← Crea pago Mercado Pago
│   ├── webhook.js                   ← Recibe notificaciones de MP
│   ├── cotizar-envio.js             ← Cotiza envío Andreani/Envíopack
│   └── pedidos.js                   ← (futuro) Lista de pedidos para admin
│
├── package.json                     ← Dependencias backend
├── vercel.json                      ← Config de deploy
├── .env.example                     ← Variables de entorno (ejemplo)
├── .gitignore                       ← Ignorar .env, node_modules, etc
└── README.md                        ← Este archivo
```

## 🚀 Deploy en 5 pasos

### 1. Crear cuenta Vercel
→ https://vercel.com (gratis con tu email o GitHub)

### 2. Subir el proyecto a GitHub
```bash
cd glod3d-tienda
git init
git add .
git commit -m "primer deploy"
gh repo create glod3d-tienda --public --source=. --push
```

### 3. Conectar Vercel al repo
- En Vercel: **Add New → Project**
- Seleccionar el repo `glod3d-tienda`
- **Framework preset:** Other
- **Output directory:** `public`
- Click "Deploy"

### 4. Configurar variables de entorno
En Vercel → tu proyecto → **Settings → Environment Variables** agregá:

| Variable | Valor | Dónde se obtiene |
|---|---|---|
| `MP_ACCESS_TOKEN` | `APP_USR-...` | mercadopago.com.ar/developers/credenciales |
| `MP_PUBLIC_KEY` | `APP_USR-...` | mismo lugar |
| `MP_WEBHOOK_SECRET` | (lo generás vos) | random string |
| `SITE_URL` | `https://glod3d.com.ar` | tu dominio |
| `ENVIOPACK_API_KEY` | `xxxxx` | envíopack.com (cuando contrates) |

⚠️ **Usá las credenciales de TEST primero**, después cambiás a producción.

### 5. Comprar el dominio y conectarlo
1. Comprar **glod3d.com.ar** en https://nic.ar (~$2.700/año)
2. En Vercel → tu proyecto → **Settings → Domains** → Add → `glod3d.com.ar`
3. Vercel te muestra los DNS que tenés que poner en NIC.ar
4. En NIC.ar → Mis dominios → Editar DNS → pegar lo que dijo Vercel
5. Esperar 1-24 hs a que propague

## 🔌 Cómo funciona el flujo de pago

```
1. Cliente arma carrito (frontend)
2. Click "Pagar con MP"
3. Frontend → POST /api/create-preference con items
4. Backend crea preferencia en MP con tu access token
5. Backend devuelve URL del checkout
6. Frontend redirige al checkout de MP
7. Cliente paga
8. MP redirige a /success o /failure
9. MP envía webhook a /api/webhook → confirmás el pago
10. Marcás pedido como pagado, mandás mail al cliente
```

## 🧪 Testing local

```bash
npm install
npm install -g vercel
vercel dev
```

Abre `http://localhost:3000` y los endpoints `/api/*` también funcionan.

## 💰 Costos mensuales estimados

| Servicio | Costo mensual | Notas |
|---|---|---|
| Dominio .com.ar | ~$225 (anual $2.700) | NIC.ar |
| Vercel Hobby | Gratis | Suficiente hasta ~100k visitas/mes |
| Mercado Pago | 0% mensual | Cobra 6,29% + IVA por venta |
| Envíopack | ~$5.000 | Cuando lo contrates |
| Cloudflare | Gratis | (opcional, mejora performance) |
| **TOTAL fijo** | **~$5.225/mes** | |

## 📧 Próximos pasos

- [ ] Sacar fotos reales de productos
- [ ] Crear cuenta MP empresarial y obtener credenciales TEST
- [ ] Hacer primer deploy en Vercel con dominio temporal `*.vercel.app`
- [ ] Probar flujo de pago en TEST
- [ ] Comprar dominio en NIC.ar
- [ ] Cambiar MP a credenciales de PRODUCCIÓN
- [ ] Contratar Envíopack o Andreani
- [ ] Configurar Google Analytics + Pixel Meta
- [ ] Lanzar 🚀
