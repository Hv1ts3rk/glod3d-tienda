// /api/create-preference.js
// Crea una preferencia de pago en Mercado Pago y devuelve la URL del checkout.
// Se llama desde el frontend cuando el cliente clickea "Pagar".

import { MercadoPagoConfig, Preference } from 'mercadopago';

const client = new MercadoPagoConfig({
  accessToken: process.env.MP_ACCESS_TOKEN,
  options: { timeout: 5000 },
});

export default async function handler(req, res) {
  // CORS para permitir llamada desde el frontend
  res.setHeader('Access-Control-Allow-Origin', process.env.SITE_URL || '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const { items, payer, shipping } = req.body;

    if (!items || !items.length) {
      return res.status(400).json({ error: 'Carrito vacío' });
    }

    // Validar y formatear items para MP
    const mpItems = items.map((item) => ({
      id: String(item.id),
      title: String(item.name).slice(0, 256),
      description: String(item.description || '').slice(0, 256),
      picture_url: item.image || undefined,
      category_id: item.category || 'home',
      quantity: Number(item.qty) || 1,
      currency_id: 'ARS',
      unit_price: Number(item.price),
    }));

    // Costo de envío como item separado (más limpio para reportes)
    if (shipping && shipping.price > 0) {
      mpItems.push({
        id: 'shipping',
        title: `Envío - ${shipping.name || 'Andreani'}`,
        quantity: 1,
        currency_id: 'ARS',
        unit_price: Number(shipping.price),
      });
    }

    const preferenceBody = {
      items: mpItems,
      payer: {
        name: payer?.name,
        surname: payer?.surname,
        email: payer?.email,
        phone: payer?.phone ? { area_code: '11', number: payer.phone } : undefined,
        identification: payer?.dni
          ? { type: 'DNI', number: String(payer.dni).replace(/\D/g, '') }
          : undefined,
        address: payer?.address ? {
          street_name: payer.address.street,
          street_number: Number(payer.address.number) || 0,
          zip_code: payer.address.zip,
        } : undefined,
      },
      back_urls: {
        success: `${process.env.SITE_URL}/success.html`,
        failure: `${process.env.SITE_URL}/failure.html`,
        pending: `${process.env.SITE_URL}/pending.html`,
      },
      auto_return: 'approved',
      external_reference: `glod-${Date.now()}`, // tu ID de pedido
      notification_url: `${process.env.SITE_URL}/api/webhook`,
      statement_descriptor: 'GLOD3D',
      payment_methods: {
        installments: 12, // hasta 12 cuotas
        excluded_payment_types: [
          // descomentar si querés excluir efectivo (Rapipago, Pago Fácil)
          // { id: 'ticket' },
        ],
      },
      shipments: {
        cost: 0, // ya está como item
        mode: 'not_specified',
      },
    };

    const preference = new Preference(client);
    const result = await preference.create({ body: preferenceBody });

    return res.status(200).json({
      id: result.id,
      init_point: result.init_point,           // URL real (producción)
      sandbox_init_point: result.sandbox_init_point, // URL de prueba
      external_reference: preferenceBody.external_reference,
    });
  } catch (err) {
    console.error('MP error:', err);
    return res.status(500).json({
      error: 'No se pudo crear la preferencia de pago',
      detail: err.message,
    });
  }
}
