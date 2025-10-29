'use client';
import { motion } from 'framer-motion';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen gradient-bg flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Card className="max-w-2xl text-center">
          <motion.h1
            className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 mb-4"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            CertificaProKimi
          </motion.h1>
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
      </motion.div>
    </main>
  );
}
