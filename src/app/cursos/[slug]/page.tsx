import { getCourse } from '@/lib/courses';
import CourseClient from './CourseClient';

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; // ← await aquí
  const course = await getCourse(slug);
  if (!course) return <div className="p-8">Curso no encontrado</div>;
  return <CourseClient course={course} />;
}
