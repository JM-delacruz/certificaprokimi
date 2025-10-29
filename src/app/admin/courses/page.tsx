'use client';
import { useEffect, useState } from 'react';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import Link from 'next/link';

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
      .then(setCourses);
  }, []);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Cursos</h2>
        <Link href="/admin/courses/new">
          <Button>Nuevo curso</Button>
        </Link>
      </div>

      <div className="grid gap-4">
        {courses.map((c) => (
          <Card key={c._id} className="flex justify-between items-center">
            <div>
              <h3 className="font-semibold">{c.title}</h3>
              <p className="text-sm text-gray-600">Slug: {c.slug} · {c.price} €</p>
            </div>
            <Link href={`/admin/courses/${c.slug}/edit`}>
              <Button variant="secondary">Editar</Button>
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
}
