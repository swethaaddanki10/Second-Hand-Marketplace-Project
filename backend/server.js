const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
require('dotenv').config();
const path = require('path');
const app = express();
const productRoutes = require('./routes/productRoutes');
// Middleware
app.use(bodyParser.json());


// Configure CORS properly
app.use(cors({
  origin: 'http://127.0.0.1:5500', // Your frontend origin
  methods: ['GET', 'POST', 'PATCH', 'DELETE','PUT'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use('/uploads', express.static('uploads'));
app.use('/uploads', express.static(path.join(__dirname, 'public', 'uploads')));
// Routes
app.use('/api/auth', authRoutes);

app.use('/api/products', productRoutes);
// Test route
app.get('/', (req, res) => {
  res.send('Second-Hand Marketplace API');
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Server Error:', err);
  
  // Handle multer file size errors
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(413).json({ 
      message: 'File too large. Maximum size is 5MB.' 
    });
  }

  // Handle file type errors
  if (err.message === 'Error: Images only!') {
    return res.status(400).json({ 
      message: 'Only JPG, PNG, or GIF images are allowed' 
    });
  }

  // Generic error handler
  res.status(500).json({ 
    message: 'Something went wrong',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});