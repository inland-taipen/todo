const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

// We are NOT using a pre-save hook here to keep the controller logic explicit.
// This is an alternative pattern to your original code. Both are valid.

module.exports = mongoose.model('User', UserSchema);