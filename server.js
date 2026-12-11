/* ================================================================
   MAIN SERVER FILE - EXPRESS SETUP
   ================================================================ */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const bodyParser = require('body-parser');
const path = require('path');

// Import database connection
const db = require('./config/database');

// Import routes
const authRoutes = require('./routes/auth');
const coursesRoutes = require('./routes/courses');
const enrollmentRoutes = require('./routes/enrollment');
const paymentRoutes = require('./routes/payment');
const learningRoutes = require('./routes/learning');
const quizRoutes = require('./routes/quiz');
const resultsRoutes = require('./routes/results');
const usersRoutes = require('./routes/users');

// Import middleware
const errorHandler = require('./middleware/errorHandler');
const requestLogger = require('./middleware/requestLogger');

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 5000;

/* ================================================================
   MIDDLEWARE SETUP
   ================================================================ */

// Security middleware (with CSP configured to allow inline scripts)
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],

      scriptSrc: [
        "'self'",
        "'unsafe-inline'",
        "https://www.paypal.com"
      ],

      scriptSrcAttr: ["'unsafe-inline'"],

      styleSrc: [
        "'self'",
        "'unsafe-inline'",
        "https://fonts.googleapis.com"
      ],

      fontSrc: [
        "'self'",
        "https://fonts.gstatic.com"
      ],

      imgSrc: [
        "'self'",
        "data:",
        "https://www.paypal.com"
      ],

      connectSrc: [
        "'self'",
        "https://www.paypal.com",
        "https://api-m.paypal.com"
      ],

      frameSrc: [
        "https://www.paypal.com"
      ]
    }
  }
}));

// CORS configuration
app.use(cors({
  origin: '*',
  credentials: false,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Body parsing middleware
app.use(bodyParser.json({ limit: '10mb' }));
app.use(bodyParser.urlencoded({ limit: '10mb', extended: true }));

// Request logging middleware
app.use(requestLogger);

// Static files - serve from root directory (where index.html lives)
app.use(express.static(path.join(__dirname)));

/* ================================================================
   ROUTES SETUP
   ================================================================ */

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'success',
    message: 'Server is running',
    timestamp: new Date().toISOString(),
    database: db ? 'connected' : 'disconnected'
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/courses', coursesRoutes);
app.use('/api/enrollment', enrollmentRoutes);
app.use('/api/payment', paymentRoutes);
app.use('/api/learning', learningRoutes);
app.use('/api/quiz', quizRoutes);
app.use('/api/results', resultsRoutes);

/* ================================================================
   404 HANDLER
   ================================================================ */

app.use((req, res) => {
  res.status(404).json({
    status: 'error',
    message: 'Route not found',
    path: req.originalUrl
  });
});

/* ================================================================
   ERROR HANDLING MIDDLEWARE
   ================================================================ */

app.use(errorHandler);

/* ================================================================
   SERVER STARTUP
   ================================================================ */

app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════════════════╗
║                  EduLearn Backend Server                   ║
╠════════════════════════════════════════════════════════════╣
║ ✓ Server running on: http://localhost:${PORT}
║ ✓ Environment: ${process.env.NODE_ENV}
║ ✓ Database: ${process.env.DB_HOST}:${process.env.DB_PORT}/${process.env.DB_NAME}
║ ✓ CORS enabled for: ${process.env.CORS_ORIGIN}
╚════════════════════════════════════════════════════════════╝
  `);
});

module.exports = app;
