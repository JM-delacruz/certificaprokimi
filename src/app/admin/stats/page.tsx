'use client';
import { useEffect, useState } from 'react';
import { Card } from '@/components/Card';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

type Data = { name: string; value: number }[];

export default function StatsPage() {
  const [data, setData] = useState<Data>([]);

  useEffect(() => {
    fetch('/api/admin/stats')
      .then((r) => r.json())
      .then(setData);
  }, []);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Estadísticas</h2>
      <Card>
        <h3 className="text-lg font-semibold mb-4">Cursos más vendidos</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#6366f1" radius={8} />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}
