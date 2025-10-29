import mongoose from 'mongoose';
import User from './src/models/User';
import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

await mongoose.connect(process.env.MONGODB_URI!);

await User.create({
  email: 'admin@certifica.app',
  password: 'Admin1234',
  role: 'admin',
});

console.log('✅ Admin creado: admin@certifica.app / Admin1234');
process.exit(0);
