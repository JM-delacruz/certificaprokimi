import mongoose from 'mongoose';
import Course from './src/models/Course.js';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

async function run() {
  await mongoose.connect(process.env.MONGODB_URI);

  await Course.deleteOne({ slug: 'manipulador-alimentos' });

  await Course.create({
    slug: 'manipulador-alimentos',
    title: 'Manipulador de Alimentos',
    price: 20,
    duration: 60,
    passingScore: 80,
    modules: [
      { title: 'Higiene personal', pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
      { title: 'Control de temperaturas', pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
    ],
    questions: [
      {
        text: '¿A qué temperatura debe estar la nevera?',
        options: ['Menos de 4 °C', 'Entre 4 y 6 °C', 'Más de 6 °C'],
        correctIndex: 0,
      },
      {
        text: '¿Cuándo debes lavarte las manos?',
        options: ['Siempre que cambies de alimento', 'Una vez al día', 'Solo al empezar el turno'],
        correctIndex: 0,
      },
    ],
  });

  console.log('✅ Curso manipulador creado');
  process.exit(0);
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
