const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const { MongoMemoryServer } = require('mongodb-memory-server');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/auth', require('./routes/authRoutes'));
app.use('/skills', require('./routes/skillRoutes'));
app.use('/analysis', require('./routes/analysisRoutes'));
app.use('/progress', require('./routes/progressRoutes'));

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Global Error Handler:', err.message);
  res.status(err.status || 500).json({ 
    message: err.message || 'Internal Server Error',
    details: err.stack 
  });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    const mongoServer = await MongoMemoryServer.create();
    const mongoUri = mongoServer.getUri();

    await mongoose.connect(mongoUri);
    
    console.log('In-Memory MongoDB Connected');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (err) {
    console.error(err);
  }
};

startServer();
