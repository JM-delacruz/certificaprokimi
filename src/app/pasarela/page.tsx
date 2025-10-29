'use client';
import { useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { PayPalScriptProvider, PayPalButtons } from '@paypal/react-paypal-js';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { Input } from '@/components/Input';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

type Method = 'stripe' | 'paypal' | 'bizum' | 'transfer';

export default function PasarelaPage() {
  const sp = useSearchParams();
  const slug = sp.get('slug')!;
  const score = sp.get('score')!;

  const [name, setName] = useState('');
  const [dni, setDni] = useState('');
  const [email, setEmail] = useState('');
  const [method, setMethod] = useState<Method>('stripe');

  const handleStripe = async () => {
    const res = await fetch('/api/create-checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ courseSlug: slug, name, dni, email, score }),
    });
    const { id } = await res.json();
    const stripe = await stripePromise;
    await stripe!.redirectToCheckout({ sessionId: id });
  };

  const createPayPalOrder = async () => {
    const res = await fetch('/api/create-paypal-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ courseSlug: slug, name, dni, email, score }),
    });
    const { id } = await res.json();
    return id;
  };

  const onPayPalApprove = async (data: any) => {
    await fetch('/api/capture-paypal-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderID: data.orderID }),
    });
    location.href = `/certificado?paypal_order_id=${data.orderID}`;
  };

  const handleBizum = () => {
    alert(`Abre tu banco y envía ${20}€ al número ${process.env.NEXT_PUBLIC_BIZUM_PHONE}. Luego envía el justificante a ${email}`);
    // Aquí podrías generar un QR con el número y cantidad
  };

  const handleTransfer = () => {
    alert(`Transferencia bancaria:\n${process.env.NEXT_PUBLIC_BANK_ACCOUNT}\nConcepto: ${slug} - ${dni}`);
  };

  return (
    <PayPalScriptProvider options={{ clientId: process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID! }}>
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-white p-4">
        <div className="max-w-4xl mx-auto grid gap-6 md:grid-cols-2">
          <Card>
            <h2 className="text-xl font-bold mb-4">¡Aprobado con {score}%!</h2>
            <p className="text-gray-600 mb-4">Rellena tus datos y elige forma de pago.</p>

            <div className="space-y-3">
              <Input placeholder="Nombre completo" value={name} onChange={(e) => setName(e.target.value)} />
              <Input placeholder="DNI" value={dni} onChange={(e) => setDni(e.target.value)} />
              <Input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
          </Card>

          <Card>
            <h3 className="text-lg font-semibold mb-4">Elige forma de pago</h3>

            <div className="space-y-3">
              <Button
                className={method === 'stripe' ? 'ring-2 ring-indigo-500' : ''}
                onClick={() => setMethod('stripe')}
              >
                💳 Tarjeta (Stripe)
              </Button>

              <Button
                className={method === 'paypal' ? 'ring-2 ring-indigo-500' : ''}
                onClick={() => setMethod('paypal')}
              >
                🅿️ PayPal
              </Button>

              <Button
                className={method === 'bizum' ? 'ring-2 ring-indigo-500' : ''}
                onClick={() => setMethod('bizum')}
              >
                📲 Bizum
              </Button>

              <Button
                className={method === 'transfer' ? 'ring-2 ring-indigo-500' : ''}
                onClick={() => setMethod('transfer')}
              >
                🏦 Transferencia
              </Button>
            </div>

            <div className="mt-4">
              {method === 'stripe' && (
                <Button onClick={handleStripe} disabled={!name || !dni || !email}>
                  Pagar con Stripe
                </Button>
              )}

              {method === 'paypal' && (
                <PayPalButtons
                  style={{ layout: 'vertical' }}
                  createOrder={createPayPalOrder}
                  onApprove={onPayPalApprove}
                />
              )}

              {method === 'bizum' && (
                <Button onClick={handleBizum} disabled={!name || !dni || !email}>
                  Generar instrucciones Bizum
                </Button>
              )}

              {method === 'transfer' && (
                <Button onClick={handleTransfer} disabled={!name || !dni || !email}>
                  Ver datos de transferencia
                </Button>
              )}
            </div>
          </Card>
        </div>
      </div>
    </PayPalScriptProvider>
  );
}
