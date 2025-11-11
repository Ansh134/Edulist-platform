const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

dotenv.config();
const app = express();

// -------------------- ✅ FIXED CORS CONFIG --------------------
const allowedOrigins = [
  'http://localhost:3000'                // Local development
];

app.use(
  cors({
    origin: function (origin, callback) {
      // ✅ Allow requests without an Origin (like Postman, mobile)
      if (!origin) return callback(null, true);

      // ✅ Allow production + localhost + all Vercel preview URLs
      if (
        allowedOrigins.includes(origin) ||
        origin.endsWith('.vercel.app')
      ) {
        return callback(null, true);
      }

      // ❌ Block everything else
      console.warn(`❌ CORS blocked request from: ${origin}`);
      return callback(new Error('Not allowed by CORS'), false);
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    credentials: true
  })
);

// -------------------- BODY PARSER --------------------
app.use(express.json());

// -------------------- MOCK DATABASE --------------------
const mockDB = {
  users: [
    {
      id: '1',
      name: 'Admin User',
      email: 'admin@edulist.com',
      phone: '1234567890',
      role: 'admin',
      password: '$2a$12$hashedpassword'
    },
    {
      id: '2',
      name: 'Test Institute',
      email: 'institute@edulist.com',
      phone: '9876543210',
      role: 'institute',
      password: '$2a$12$hashedpassword'
    }
  ],
  institutes: [
    {
      id: '1',
      name: 'Delhi Public School',
      category: 'school',
      description: 'One of the leading schools in the city',
      address: { city: 'New Delhi', state: 'Delhi' },
      rating: { average: 4.5, count: 120 },
      status: 'approved'
    }
  ],
  reviews: [],
  enquiries: []
};

// -------------------- ROUTES --------------------

// ✅ Debug route to check origin
app.get('/api/debug-cors', (req, res) => {
  res.json({
    origin: req.headers.origin || 'no origin header received',
    message: 'CORS check successful ✅'
  });
});

// ✅ Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    database: 'Mock DB + MongoDB connected'
  });
});

// ✅ Test route
app.get('/api/test', (req, res) => {
  res.json({ message: 'Server is working with mock database!' });
});

// -------------------- MONGODB CONNECTION & SERVER START --------------------
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('✅ MongoDB connected successfully');

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(`📍 Health check: http://localhost:${PORT}/api/health`);
    });
  })
  .catch(err => {
    console.error('❌ MongoDB connection error:', err);
    process.exit(1);
  });
