import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['admin', 'user'], default: 'user' },
}, { timestamps: true });

UserSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

const User = mongoose.models.User || mongoose.model('User', UserSchema);

async function run() {
  await mongoose.connect(process.env.MONGODB_URI || '');
  await User.create({
    email: 'admin@certifica.app',
    password: 'Admin1234',
    role: 'admin',
  });
  console.log('✅ Admin creado: admin@certifica.app / Admin1234');
  process.exit(0);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
