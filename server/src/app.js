const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const cookieParser = require('cookie-parser');
const rateLimit = require('express-rate-limit');
const errorHandler = require('./middleware/errorHandler');
const notFound = require('./middleware/notFound');

// Import Routes
const authRoutes = require('./routes/authRoutes');
const facilityRoutes = require('./routes/facilityRoutes');
const eventRoutes = require('./routes/eventRoutes');
const venueRoutes = require('./routes/venueRoutes');
const menuCategoryRoutes = require('./routes/menuCategoryRoutes');
const menuItemRoutes = require('./routes/menuItemRoutes');
const inquiryRoutes = require('./routes/inquiryRoutes');
const subscriptionRoutes = require('./routes/subscriptionRoutes');
const userRoutes = require('./routes/userRoutes');
const uploadRoutes = require('./routes/uploadRoutes');
const cashIncomeRoutes = require('./routes/cashIncomeRoutes');
const articleRoutes = require('./routes/articleRoutes');

// Initialize Express app
const app = express();

// Security Middleware
app.use(helmet());

// Compression Middleware (reduces response size by ~70%)
app.use(compression({
  level: 6,           // Balanced compression level
  threshold: 1024,    // Only compress responses > 1KB
  filter: (req, res) => {
    // Don't compress if client doesn't support it
    if (req.headers['x-no-compression']) return false;
    return compression.filter(req, res);
  }
}));

// CORS Configuration
const corsOptions = {
  origin: process.env.CLIENT_URL || 'http://localhost:3004',
  credentials: true,
  optionsSuccessStatus: 200
};
app.use(cors(corsOptions));

// Body Parser Middleware (with size limits for memory efficiency)
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

// Cookie Parser Middleware
app.use(cookieParser());

// Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later',
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api/', limiter);

// Health Check Route
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'American Family Club API is running',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// API Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/upload', uploadRoutes);
app.use('/api/v1/facilities', facilityRoutes);
app.use('/api/v1/events', eventRoutes);
app.use('/api/v1/venues', venueRoutes);
app.use('/api/v1/menu-categories', menuCategoryRoutes);
app.use('/api/v1/menu-items', menuItemRoutes);
app.use('/api/v1/inquiries', inquiryRoutes);
app.use('/api/v1/subscriptions', subscriptionRoutes);
app.use('/api/v1/cash-income', cashIncomeRoutes);
app.use('/api/v1/articles', articleRoutes);

// 404 Handler - Must be after all other routes
app.use(notFound);

// Error Handler - Must be last
app.use(errorHandler);

module.exports = app;
