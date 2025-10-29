'use client';
import { Card } from '@/components/Card';
import Link from 'next/link';

const sections = [
  { name: 'Cursos', href: '/admin/courses', desc: 'Crear, editar y eliminar cursos' },
  { name: 'Preguntas', href: '/admin/questions', desc: 'Gestión de preguntas por curso' },
  { name: 'Certificados', href: '/admin/certificates', desc: 'Ver y descargar certificados emitidos' },
  { name: 'Pagos', href: '/admin/payments', desc: 'Revisar pagos y métodos' },
];

export default function AdminPage() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {sections.map((s) => (
        <Link key={s.href} href={s.href}>
          <Card className="hover:shadow-xl transition cursor-pointer h-full flex flex-col justify-between">
            <div>
              <h2 className="text-lg font-semibold mb-2">{s.name}</h2>
              <p className="text-sm text-gray-600">{s.desc}</p>
            </div>
            <span className="mt-4 text-indigo-600 font-medium">Ir →</span>
          </Card>
        </Link>
      ))}
    </div>
  );
}
