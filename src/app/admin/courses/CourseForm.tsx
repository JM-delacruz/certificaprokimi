'use client';
import { useState } from 'react';
import { Button } from '@/components/Button';
import { Input } from '@/components/Input';

type Props = {
  initial?: any;
  onSubmit: (data: any) => Promise<void>;
};

export default function CourseForm({ initial, onSubmit }: Props) {
  const [title, setTitle] = useState(initial?.title || '');
  const [slug, setSlug] = useState(initial?.slug || '');
  const [price, setPrice] = useState(initial?.price || 20);

  const handleSave = async () => {
    await onSubmit({ title, slug, price });
  };

  return (
    <div className="card space-y-4">
      <h3 className="text-lg font-semibold">{initial ? 'Editar curso' : 'Nuevo curso'}</h3>
      <Input placeholder="Título" value={title} onChange={(e) => setTitle(e.target.value)} />
      <Input placeholder="Slug (sin espacios)" value={slug} onChange={(e) => setSlug(e.target.value)} />
      <Input type="number" placeholder="Precio €" value={price} onChange={(e) => setPrice(Number(e.target.value))} />
      <Button onClick={handleSave}>{initial ? 'Guardar cambios' : 'Crear curso'}</Button>
    </div>
  );
}
