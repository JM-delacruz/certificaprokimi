'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import CourseForm from '../../../CourseForm';
import FileUpload from '@/components/FileUpload';
import { Card } from '@/components/Card';
import toast from 'react-hot-toast';

export default function EditCoursePage() {
  const { slug } = useParams();
  const router = useRouter();
  const [course, setCourse] = useState<any>(null);

  useEffect(() => {
    fetch(`/api/admin/courses/${slug}`)
      .then((r) => r.json())
      .then(setCourse);
  }, [slug]);

  if (!course) return <p className="p-8">Cargando...</p>;

  const updateCourse = async (data: any) => {
    await fetch(`/api/admin/courses/${slug}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    toast.success('Curso actualizado');
    router.push('/admin/courses');
  };

  return (
    <div className="space-y-6">
      <CourseForm initial={course} onSubmit={updateCourse} />
      <Card>
        <h3 className="text-lg font-semibold mb-4">Temarios PDF</h3>
        {course.modules.map((m: any, i: number) => (
          <div key={i} className="mb-4">
            <p className="text-sm font-medium">{m.title}</p>
            <FileUpload
              onUpload={(url) => {
                const mods = [...course.modules];
                mods[i].pdfUrl = url;
                setCourse({ ...course, modules: mods });
              }}
            />
          </div>
        ))}
      </Card>
    </div>
  );
}
