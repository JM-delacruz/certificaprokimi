'use client';
import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import toast from 'react-hot-toast';

type Question = { text: string; options: string[]; correctIndex: number };

export default function ExamPage() {
  const { slug } = useParams();
  const router = useRouter();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<number[]>([]);
  const [current, setCurrent] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60 * 5); // 5 min

  useEffect(() => {
    fetch(`/api/courses/${slug}/questions`)
      .then((r) => r.json())
      .then(setQuestions)
      .catch(() => toast.error('Error al cargar preguntas'));
  }, [slug]);

  useEffect(() => {
    if (timeLeft <= 0) {
      toast.error('Tiempo agotado');
      finish();
    }
    const t = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(t);
  }, [timeLeft]);

  if (questions.length === 0) return <p className="p-8">Cargando...</p>;

  const score = () => {
    let ok = 0;
    answers.forEach((a, i) => { if (a === questions[i].correctIndex) ok++; });
    return Math.round((ok / questions.length) * 100);
  };

  const finish = () => {
    const s = score();
    if (s >= 80) {
      router.push(`/pasarela?slug=${slug}&score=${s}&name=&dni=&email=`);
    } else {
      toast.error(`Has sacado ${s}%. Necesitas 80% o más.`);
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
    <div className="min-h-screen gradient-bg p-4">
      <div className="max-w-2xl mx-auto space-y-6">
        <Card>
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm text-gray-500">Pregunta {current + 1} / {questions.length}</span>
            <span className="text-sm font-semibold text-indigo-600">{Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
            <div className="bg-indigo-600 h-2 rounded-full" style={{ width: `${((current + 1) / questions.length) * 100}%` }} />
          </div>
          <h2 className="text-xl font-semibold mb-4">{q.text}</h2>
          <div className="space-y-3">
            {q.options.map((opt, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswer(idx)}
                className={`w-full text-left border rounded-xl px-4 py-3 transition ${answers[current] === idx ? 'border-indigo-600 bg-indigo-50' : 'border-gray-300 hover:border-gray-400'}`}
              >
                {opt}
              </button>
            ))}
          </div>
          {answers.length === questions.length && (
            <div className="mt-6 text-right">
              <Button onClick={finish}>Finalizar examen</Button>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
