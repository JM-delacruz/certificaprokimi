'use client';
import { useRouter } from 'next/navigation';
import CourseForm from '../CourseForm';

export default function NewCoursePage() {
  const router = useRouter();

  const createCourse = async (data: any) => {
    await fetch('/api/admin/courses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    router.push('/admin/courses');
  };

  return <CourseForm onSubmit={createCourse} />;
}
