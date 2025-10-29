'use client';
import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';

type Question = { text: string; options: string[]; correctIndex: number };

export default function ExamPage() {
  const { slug } = useParams();
  const router = useRouter();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<number[]>([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    fetch(`/api/courses/${slug}/questions`)
      .then(r => r.json())
      .then(setQuestions);
  }, [slug]);

  if (questions.length === 0) return <div className="p-8">Cargando preguntas…</div>;

  const score = () => {
    let ok = 0;
    answers.forEach((a, i) => { if (a === questions[i].correctIndex) ok++; });
    return Math.round((ok / questions.length) * 100);
  };

  const finish = () => {
    const s = score();
    if (s >= 80) {
      router.push(`/pasarela?slug=${slug}&score=${s}`);
    } else {
      alert(`Has sacado ${s}%. Necesitas 80% o más.`);
    }
  };

  const handleAnswer = (index: number) => {
    const next = [...answers];
    next[current] = index;
    setAnswers(next);
    if (current < questions.length - 1) setCurrent(current + 1);
  };

  const q = questions[current];

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-2xl mx-auto bg-white rounded shadow p-6">
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm text-gray-500">Pregunta {current + 1} / {questions.length}</span>
          <span className="text-sm text-gray-500">Respuestas: {answers.length}</span>
        </div>
        <h2 className="text-xl font-semibold mb-4">{q.text}</h2>
        <div className="space-y-3">
          {q.options.map((opt, idx) => (
            <button
              key={idx}
              onClick={() => handleAnswer(idx)}
              className="w-full text-left border rounded px-4 py-2 hover:bg-blue-50"
            >
              {opt}
            </button>
          ))}
        </div>
        {answers.length === questions.length && (
          <div className="mt-6 text-right">
            <button onClick={finish} className="bg-green-600 text-white px-6 py-2 rounded">
              Finalizar
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
