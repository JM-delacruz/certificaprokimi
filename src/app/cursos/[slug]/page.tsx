import { getCourse } from '@/lib/courses';
import CourseClient from './CourseClient';

export default async function Page({ params }: { params: { slug: string } }) {
  const course = await getCourse(params.slug);
  if (!course) return <div className="p-8">Curso no encontrado</div>;
  return <CourseClient course={course} />;
}
