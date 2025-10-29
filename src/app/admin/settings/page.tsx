'use client';
import { useState } from 'react';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import BackButton from '@/components/BackButton';
import toast from 'react-hot-toast';

export default function SettingsPage() {
  const [email, setEmail] = useState('admin@certifica.app');
  const [password, setPassword] = useState('');

  const save = async () => {
    if (!password) return toast.error('Escribe nueva contraseña');
    const res = await fetch('/api/admin/settings', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    if (res.ok) {
      toast.success('Contraseña actualizada');
      setPassword('');
    } else {
      toast.error('Error al guardar');
    }
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <BackButton />
      <h2 className="text-2xl font-bold">Ajustes</h2>
      <Card>
        <div className="space-y-4">
          <Input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <Input type="password" placeholder="Nueva contraseña" value={password} onChange={(e) => setPassword(e.target.value)} />
          <Button onClick={save} className="btn-primary w-full">
            Guardar cambios
          </Button>
        </div>
      </Card>
    </div>
  );
}
