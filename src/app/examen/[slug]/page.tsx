'use client';
import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import { ClockIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

type Question = { text: string; options: string[]; correctIndex: number };

export default function ExamPage() {
  const { slug } = useParams();
  const router = useRouter();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<number[]>([]);
  const [current, setCurrent] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60 * 5);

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

  if (questions.length === 0) return <p className="p-8 text-center">Cargando...</p>;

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
      <div className="max-w-3xl mx-auto space-y-6">
        <Card>
          <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-4">
            <div className="flex items-center gap-2">
              <ClockIcon className="w-5 h-5 text-indigo-600" />
              <span className="text-lg font-semibold text-indigo-600">
                {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircleIcon className="w-5 h-5 text-green-600" />
              <span className="text-sm text-gray-600">Pregunta {current + 1} / {questions.length}</span>
            </div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 mb-6">
            <motion.div
              className="bg-indigo-600 h-3 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${((current + 1) / questions.length) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
          <motion.h2
            className="text-xl md:text-2xl font-semibold mb-6 text-center"
            key={current}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {q.text}
          </motion.h2>
          <div className="grid gap-4">
            {q.options.map((opt, idx) => (
              <motion.button
                key={idx}
                onClick={() => handleAnswer(idx)}
                className={`w-full text-left border rounded-xl px-4 py-4 transition ${answers[current] === idx ? 'border-indigo-600 bg-indigo-50' : 'border-gray-300 hover:border-gray-400'}`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {opt}
              </motion.button>
            ))}
          </div>
          {answers.length === questions.length && (
            <div className="mt-6 text-center">
              <Button onClick={finish}>Finalizar examen</Button>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
