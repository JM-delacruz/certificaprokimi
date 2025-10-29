'use client';
import { useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { PayPalScriptProvider, PayPalButtons } from '@paypal/react-paypal-js';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import { motion } from 'framer-motion';
import { CreditCardIcon, BanknotesIcon, QrCodeIcon, ArrowRightIcon } from '@heroicons/react/24/outline';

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
    alert(`Abre tu banco y envía 20€ al número ${process.env.NEXT_PUBLIC_BIZUM_PHONE}. Luego envía el justificante a ${email}`);
  };

  const handleTransfer = () => {
    alert(`Transferencia:\n${process.env.NEXT_PUBLIC_BANK_ACCOUNT}\nConcepto: ${slug} - ${dni}`);
  };

  return (
    <PayPalScriptProvider options={{ clientId: process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID! }}>
      <div className="min-h-screen gradient-bg p-4">
        <div className="max-w-5xl mx-auto grid gap-6 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <h2 className="text-2xl font-bold mb-4">¡Aprobado con {score}%!</h2>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Rellena tus datos y elige forma de pago para obtener tu certificado.
              </p>
              <div className="space-y-4">
                <Input placeholder="Nombre completo" value={name} onChange={(e) => setName(e.target.value)} />
                <Input placeholder="DNI" value={dni} onChange={(e) => setDni(e.target.value)} />
                <Input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card>
              <h3 className="text-xl font-semibold mb-4">Elige forma de pago</h3>
              <div className="grid gap-3">
                {[
                  { id: 'stripe', label: 'Tarjeta', icon: CreditCardIcon },
                  { id: 'paypal', label: 'PayPal', icon: BanknotesIcon },
                  { id: 'bizum', label: 'Bizum', icon: QrCodeIcon },
                  { id: 'transfer', label: 'Transferencia', icon: ArrowRightIcon },
                ].map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setMethod(m.id as Method)}
                    className={`flex items-center gap-3 p-4 rounded-xl border-2 transition ${method === m.id ? 'border-indigo-600 bg-indigo-50' : 'border-gray-300 hover:border-gray-400'}`}
                  >
                    <m.icon className="w-5 h-5" />
                    <span className="flex-1 text-left font-medium">{m.label}</span>
                    {method === m.id && <ArrowRightIcon className="w-4 h-4 text-indigo-600" />}
                  </button>
                ))}
              </div>

              <div className="mt-6">
                {method === 'stripe' && (
                  <Button onClick={handleStripe} disabled={!name || !dni || !email} className="w-full">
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
                  <Button onClick={handleBizum} disabled={!name || !dni || !email} className="w-full">
                    Generar instrucciones Bizum
                  </Button>
                )}

                {method === 'transfer' && (
                  <Button onClick={handleTransfer} disabled={!name || !dni || !email} className="w-full">
                    Ver datos de transferencia
                  </Button>
                )}
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </PayPalScriptProvider>
  );
}
