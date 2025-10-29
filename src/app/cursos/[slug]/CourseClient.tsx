'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CourseClient({ course }: { course: any }) {
  const router = useRouter();
  const [currentModule, setCurrentModule] = useState(0);

  const startExam = () => {
    router.push(`/examen/${course.slug}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto bg-white rounded shadow p-6">
        <h1 className="text-2xl font-bold mb-4">{course.title}</h1>

        <div className="mb-4">
          <h2 className="text-lg font-semibold mb-2">Módulos</h2>
          <div className="flex gap-2 flex-wrap">
            {course.modules.map((m: any, i: number) => (
              <button
                key={i}
                onClick={() => setCurrentModule(i)}
                className={`px-3 py-1 rounded text-sm ${i === currentModule ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
              >
                {m.title}
              </button>
            ))}
          </div>
        </div>

        <iframe
          src={course.modules[currentModule].pdfUrl}
          className="w-full h-96 border rounded"
        />

        <div className="mt-6 flex justify-end">
          <button
            onClick={startExam}
            className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
          >
            Empezar examen
          </button>
        </div>
      </div>
    </div>
  );
}
