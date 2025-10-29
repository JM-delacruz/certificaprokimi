'use client';
import { useEffect, useState } from 'react';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import BackButton from '@/components/BackButton';
import { CurrencyEuroIcon } from '@heroicons/react/24/outline';

type Payment = {
  _id: string;
  method: string;
  amount: number;
  createdAt: string;
};

export default function PaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>([]);

  useEffect(() => {
    fetch('/api/admin/payments')
      .then((r) => r.json())
      .then(setPayments);
  }, []);

  const total = payments.reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <BackButton />
      <div className="flex items-center gap-3">
        <CurrencyEuroIcon className="w-6 h-6 text-green-600" />
        <h2 className="text-2xl font-bold">Pagos recibidos</h2>
      </div>

      <Card>
        <p className="text-sm text-gray-600">Total recaudado</p>
        <p className="text-3xl font-bold text-green-600">{total.toFixed(2)} €</p>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {payments.map((p) => (
          <Card key={p._id} className="flex justify-between items-center">
            <div>
              <p className="font-semibold">{p.method}</p>
              <p className="text-sm text-gray-600">{new Date(p.createdAt).toLocaleDateString()}</p>
            </div>
            <p className="text-lg font-bold">{p.amount} €</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
