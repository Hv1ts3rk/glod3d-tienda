// /api/webhook.js
// Recibe notificaciones de Mercado Pago cuando un pago cambia de estado.
// MP llama a esta URL automáticamente. Tenés que configurarla en:
// developers.mercadopago.com.ar → tu app → Webhooks
// y poner: https://tu-dominio.com/api/webhook

import { MercadoPagoConfig, Payment } from 'mercadopago';
import crypto from 'crypto';

const client = new MercadoPagoConfig({
  accessToken: process.env.MP_ACCESS_TOKEN,
});

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();

  try {
    // 1. Validar firma del webhook (seguridad — evita que cualquiera te llame)
    const signature = req.headers['x-signature'];
    const requestId = req.headers['x-request-id'];
    const dataId = req.query['data.id'] || req.body?.data?.id;

    if (process.env.MP_WEBHOOK_SECRET && signature) {
      const isValid = validateSignature(signature, requestId, dataId, process.env.MP_WEBHOOK_SECRET);
      if (!isValid) {
        console.warn('Webhook con firma inválida');
        return res.status(401).json({ error: 'Invalid signature' });
      }
    }

    // 2. Solo nos interesa el evento "payment"
    const { type, data } = req.body || {};
    if (type !== 'payment' || !data?.id) {
      return res.status(200).json({ received: true });
    }

    // 3. Pedir el detalle del pago a MP
    const payment = new Payment(client);
    const paymentInfo = await payment.get({ id: data.id });

    const order = {
      mpPaymentId: paymentInfo.id,
      externalReference: paymentInfo.external_reference,
      status: paymentInfo.status,           // approved | pending | rejected | in_process
      statusDetail: paymentInfo.status_detail,
      amount: paymentInfo.transaction_amount,
      payer: paymentInfo.payer,
      paymentMethod: paymentInfo.payment_method_id,
      installments: paymentInfo.installments,
      dateApproved: paymentInfo.date_approved,
    };

    // 4. Acá hacés lo que corresponda según el estado
    switch (order.status) {
      case 'approved':
        // ✅ Pago confirmado
        // - Marcar pedido como pagado en tu DB
        // - Enviar mail de confirmación al cliente
        // - Generar etiqueta de envío en Andreani/Envíopack
        // - Notificar al taller para empezar producción
        console.log(`✅ Pago aprobado: ${order.externalReference}`);
        await onPaymentApproved(order);
        break;

      case 'pending':
      case 'in_process':
        // ⏳ Esperando (común en efectivo / transferencia)
        console.log(`⏳ Pago pendiente: ${order.externalReference}`);
        break;

      case 'rejected':
        // ❌ Rechazado
        console.log(`❌ Pago rechazado: ${order.externalReference} - ${order.statusDetail}`);
        break;
    }

    return res.status(200).json({ received: true });
  } catch (err) {
    console.error('Webhook error:', err);
    // Devolver 200 igual para que MP no reintente infinitamente.
    // En producción, loguear a Sentry/Datadog.
    return res.status(200).json({ received: true, error: err.message });
  }
}

function validateSignature(signature, requestId, dataId, secret) {
  // Formato del header x-signature: "ts=1234567890,v1=abc123..."
  const parts = signature.split(',').reduce((acc, p) => {
    const [k, v] = p.split('=');
    acc[k.trim()] = v.trim();
    return acc;
  }, {});

  const manifest = `id:${dataId};request-id:${requestId};ts:${parts.ts};`;
  const hmac = crypto.createHmac('sha256', secret).update(manifest).digest('hex');
  return hmac === parts.v1;
}

// Acá conectás con tu base de datos / mail / Andreani
async function onPaymentApproved(order) {
  // EJEMPLO — reemplazar con tu lógica real:
  //
  // 1. Guardar en DB (Supabase, Firebase, MongoDB, etc.)
  // await db.collection('pedidos').insertOne(order);
  //
  // 2. Mandar mail con Resend / Sendgrid
  // await sendEmail({
  //   to: order.payer.email,
  //   subject: `Tu pedido #${order.externalReference} fue confirmado`,
  //   html: orderConfirmationTemplate(order),
  // });
  //
  // 3. Generar envío
  // await fetch(`${process.env.SITE_URL}/api/crear-envio`, {
  //   method: 'POST',
  //   body: JSON.stringify({ orderId: order.externalReference }),
  // });

  return true;
}
