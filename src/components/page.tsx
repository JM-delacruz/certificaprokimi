'use client';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center px-4">
      <Card className="max-w-2xl text-center">
        <h1 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 mb-4">
          CertificaProKimi
        </h1>
        <p className="text-gray-600 mb-6">
          Cursos online obligatorios para empresas. Certificado oficial inmediato.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/cursos/manipulador-alimentos">
            <Button>Empezar curso manipulador</Button>
          </Link>
          <Link href="/admin">
            <Button variant="secondary">Panel de admin</Button>
          </Link>
        </div>
      </Card>
    </main>
  );
}
