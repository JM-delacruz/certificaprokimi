'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import toast from 'react-hot-toast';
import { PlusIcon, TrashIcon } from '@heroicons/react/24/outline';

type Question = {
  _id?: string;
  text: string;
  options: string[];
  correctIndex: number;
};

function SortableQuestion({ question, index, updateQuestion, removeQuestion }: any) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: index });
  const style = { transform: CSS.Transform.toString(transform), transition };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <Card className="p-4 cursor-move">
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm font-medium">Pregunta {index + 1}</span>
          <button onClick={() => removeQuestion(index)} className="text-red-600 hover:text-red-800">
            <TrashIcon className="w-5 h-5" />
          </button>
        </div>
        <Input
          placeholder="Texto de la pregunta"
          value={question.text}
          onChange={(e) => updateQuestion(index, 'text', e.target.value)}
          className="mb-3"
        />
        <div className="grid gap-2">
          {question.options.map((opt: string, i: number) => (
            <div key={i} className="flex items-center gap-2">
              <Input
                placeholder={`Opción ${i + 1}`}
                value={opt}
                onChange={(e) => {
                  const opts = [...question.options];
                  opts[i] = e.target.value;
                  updateQuestion(index, 'options', opts);
                }}
              />
              <input
                type="radio"
                name={`correct-${index}`}
                checked={question.correctIndex === i}
                onChange={() => updateQuestion(index, 'correctIndex', i)}
                className="radio"
              />
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

export default function QuestionsPage() {
  const { slug } = useParams();
  const router = useRouter();
  const [questions, setQuestions] = useState<Question[]>([]);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  useEffect(() => {
    fetch(`/api/admin/courses/${slug}/questions`)
      .then((r) => r.json())
      .then(setQuestions)
      .catch(() => toast.error('Error al cargar preguntas'));
  }, [slug]);

  const addQuestion = () => {
    setQuestions([...questions, { text: '', options: ['', '', ''], correctIndex: 0 }]);
  };

  const updateQuestion = (index: number, field: keyof Question, value: any) => {
    const updated = [...questions];
    updated[index][field] = value;
    setQuestions(updated);
  };

  const removeQuestion = (index: number) => {
    setQuestions(questions.filter((_, i) => i !== index));
  };

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    if (!over) return;
    const oldIndex = questions.findIndex((_, i) => i === active.id);
    const newIndex = questions.findIndex((_, i) => i === over.id);
    setQuestions(arrayMove(questions, oldIndex, newIndex));
  };

  const saveQuestions = async () => {
    const valid = questions.every((q) => q.text && q.options.every((o) => o));
    if (!valid) return toast.error('Completa todas las preguntas');
    await fetch(`/api/admin/courses/${slug}/questions`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(questions),
    });
    toast.success('Preguntas guardadas');
    router.push('/admin/courses');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <h2 className="text-2xl font-bold">Preguntas del curso</h2>
        <div className="flex gap-2">
          <Button onClick={addQuestion} className="btn-secondary">
            <PlusIcon className="w-5 h-5 mr-2" />
            Añadir pregunta
          </Button>
          <Button onClick={saveQuestions} className="btn-primary">
            Guardar
          </Button>
        </div>
      </div>

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={questions.map((_, i) => i)} strategy={verticalListSortingStrategy}>
          <div className="space-y-4">
            {questions.map((q, index) => (
              <SortableQuestion
                key={index}
                question={q}
                index={index}
                updateQuestion={updateQuestion}
                removeQuestion={removeQuestion}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
}
