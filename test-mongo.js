import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error('❌ MONGODB_URI no definida');
  process.exit(1);
}

async function test() {
  try {
    await mongoose.connect(uri);
    console.log('✅ MongoDB conectado');
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log('Colecciones:', collections.map(c => c.name));
    process.exit(0);
  } catch (err) {
    console.error('❌ Error:', err.message);
    process.exit(1);
  }
}

test();
