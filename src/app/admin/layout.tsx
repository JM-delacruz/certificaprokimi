'use client';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Nav from './Nav';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === 'loading') return;
    if (!session) router.push('/api/auth/signin?callbackUrl=/admin');
  }, [session, status, router]);

  if (status === 'loading') return <p className="p-8">Cargando...</p>;
  if (!session) return null;

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Nav />
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
