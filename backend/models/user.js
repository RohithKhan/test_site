const mongoose = require('../db');

const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true, trim: true },
  email:   { type: String, required: true, trim: true, lowercase: true },
  phone:   { type: String, required: true, trim: true },
  address: { type: String, default: '' },
  department:   { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
