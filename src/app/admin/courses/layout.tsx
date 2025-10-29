'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Nav from './Nav';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const t = localStorage.getItem('token');
    if (!t) {
      router.replace('/auth');
      return;
    }
    setToken(t);
    // Fuerza reload para evitar caché de Next.js
    if (!window.location.href.includes('reload')) {
      window.location.href += '?reload=1';
    }
  }, [router]);

  if (!token) return <p className="p-8 text-center">Verificando acceso...</p>;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex">
      <Nav />
      <main className="flex-1 p-4 md:p-8 max-w-6xl mx-auto w-full">{children}</main>
    </div>
  );
}
