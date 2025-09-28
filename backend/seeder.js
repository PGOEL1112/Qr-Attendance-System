const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.error(err));

async function seedAdmin() {
  const existing = await User.findOne({ role: 'admin' });
  if (!existing) {
    const admin = new User({
      name: 'Super Admin',
      email: 'admin@example.com',
      password: 'admin123', // Will be hashed if you have pre-save middleware in User model
      role: 'admin'
    });
    await admin.save();
    console.log('Admin user created');
  } else {
    console.log('Admin already exists');
  }
  process.exit();
}

seedAdmin();
