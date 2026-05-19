// /api/cotizar-envio.js
// Cotiza envío vía Envíopack (agregador que incluye Andreani, OCA, Correo).
// Reemplazar con Andreani directo cuando tengas contrato comercial.

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', process.env.SITE_URL || '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const { cp, items } = req.body;
    if (!cp || !items?.length) {
      return res.status(400).json({ error: 'Faltan CP o items' });
    }

    // Calcular peso y volumen total del paquete
    // Cada producto debería tener weight (g) y dimensiones en data.js
    const weight = items.reduce((s, i) => s + (i.weight || 500) * i.qty, 0); // gramos
    const volume = items.reduce((s, i) => s + (i.volume || 2000) * i.qty, 0); // cm³

    // Si tenés ENVIOPACK_API_KEY → cotización real
    if (process.env.ENVIOPACK_API_KEY) {
      const response = await fetch('https://api.enviopack.com/v1/envios/cotizar', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.ENVIOPACK_API_KEY}`,
        },
        body: JSON.stringify({
          cp_origen: process.env.CP_ORIGEN || '1414', // tu CP del taller
          cp_destino: cp,
          peso: weight,
          alto: 20, ancho: 30, largo: 30, // medidas estándar de tu caja
          modalidad: 'D', // D=domicilio, S=sucursal
        }),
      });
      const data = await response.json();
      return res.status(200).json({
        zone: detectZone(cp),
        options: data.cotizaciones?.map(c => ({
          id: c.id_servicio,
          name: `${c.transporte} ${c.modalidad === 'D' ? 'a domicilio' : 'a sucursal'}`,
          eta: `${c.tiempo_entrega} días hábiles`,
          price: Math.round(c.costo),
        })) || [],
      });
    }

    // Fallback: tabla simulada por prefijo de CP (mismo que tiene el frontend hoy)
    return res.status(200).json(getStaticQuote(cp));
  } catch (err) {
    console.error('Shipping error:', err);
    return res.status(500).json({ error: 'No se pudo cotizar el envío' });
  }
}

function detectZone(cp) {
  const n = parseInt(String(cp).slice(0, 4), 10);
  if (n >= 1000 && n <= 1499) return 'CABA';
  if (n >= 1600 && n <= 1900) return 'GBA';
  return 'Resto del país';
}

function getStaticQuote(cp) {
  const zone = detectZone(cp);
  if (zone === 'CABA') return {
    zone,
    options: [
      { id: 'moto', name: 'Moto cadetería', eta: 'Hoy o mañana', price: 4500 },
      { id: 'andreani', name: 'Andreani Sucursal', eta: '2-3 días hábiles', price: 5800 },
      { id: 'correo', name: 'Correo Argentino', eta: '4-6 días hábiles', price: 4200 },
    ]
  };
  if (zone === 'GBA') return {
    zone,
    options: [
      { id: 'andreani', name: 'Andreani a domicilio', eta: '3-5 días hábiles', price: 6900 },
      { id: 'correo', name: 'Correo Argentino', eta: '4-7 días hábiles', price: 5400 },
    ]
  };
  return {
    zone,
    options: [
      { id: 'andreani', name: 'Andreani Sucursal', eta: '5-8 días hábiles', price: 9800 },
      { id: 'correo', name: 'Correo Argentino', eta: '7-12 días hábiles', price: 7500 },
    ]
  };
}
