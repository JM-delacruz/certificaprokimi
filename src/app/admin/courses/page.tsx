import BackButton from "@/components/BackButton";
import BackButton from "@/components/BackButton";
'use client';
import { useEffect, useState } from 'react';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import Link from 'next/link';
import { PencilIcon, TrashIcon, PlusIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

type Course = {
  _id: string;
  title: string;
  slug: string;
  price: number;
};

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);

  useEffect(() => {
    fetch('/api/admin/courses')
      .then((r) => r.json())
      .then(setCourses)
      .catch(() => toast.error('Error al cargar cursos'));
  }, []);

  const deleteCourse = async (id: string) => {
    if (!confirm('¿Eliminar curso?')) return;
    await fetch(`/api/admin/courses/${c.slug}`, { method: 'DELETE' });
    setCourses((prev) => prev.filter((c) => c._id !== id));
    toast.success('Curso eliminado');
  };

  return (
    <div>
      <BackButton />
      <BackButton />
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
        <h2 className="text-2xl font-bold">Cursos</h2>
        <Link href="/admin/courses/new">
          <Button className="btn-primary">
            <PlusIcon className="w-5 h-5 mr-2" />
            Nuevo curso
          </Button>
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {courses.map((c) => (
          <Card key={c._id} className="flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-semibold">{c.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Slug: {c.slug}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">{c.price} €</p>
            </div>
            <div className="flex gap-2 mt-4">
              <Link href={`/admin/courses/${c.slug}/edit`} className="btn-secondary flex-1 text-center">
                <PencilIcon className="w-4 h-4 inline mr-1" />
                Editar
              </Link>
              <button onClick={() => deleteCourse(c._id)} className="btn-secondary flex-1">
                <TrashIcon className="w-4 h-4 inline mr-1" />
                Borrar
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
