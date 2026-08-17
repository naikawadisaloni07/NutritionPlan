const mongoose = require('mongoose');

// This is the connection string — open this SAME address in MongoDB Compass
// to view the "nutriplan" database and its "plans" collection.
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/nutriplan';

mongoose.connect(MONGO_URI)
  .then(() => console.log('Connected to MongoDB at', MONGO_URI))
  .catch((err) => console.error('MongoDB connection error:', err));

module.exports = mongoose;
