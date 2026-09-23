require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');

//Import middleware
const { errorHandler, notFound } = require('./middleware/errorHandler');
const { apiLimiter } = require('./middleware/rateLimiter');

// Import routes
const authRoutes = require('./routes/auth');
const serviceRoutes = require('./routes/services');
const bookingRoutes = require('./routes/bookings');
const articleRoutes = require('./routes/articles');
const contactRoutes = require('./routes/contact');
const aiRoutes = require('./routes/ai');
const adminRoutes = require('./routes/admin');
const clinicRoutes = require('./routes/clinic');
const mediaRoutes = require('./routes/media');

// Initialize Express app
const app = express();

// Vercel forwards the original client IP through its trusted proxy layer.
app.set('trust proxy', 1);

let initializationPromise;

const initializeApp = () => {
    if (!initializationPromise) {
        if (!process.env.MONGODB_URI) {
            initializationPromise = Promise.reject(new Error('MONGODB_URI is not configured'));
        } else {
            initializationPromise = mongoose.connect(process.env.MONGODB_URI)
                .then(async () => {
                    console.log('MongoDB connected successfully');
                    await require('./utils/seedAdmin')();
                });
        }
    }

    return initializationPromise;
};

// Middleware
app.use(helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' }
})); // Security headers
const configuredOrigins = (process.env.FRONTEND_URL || '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

if (process.env.NODE_ENV !== 'production') {
    configuredOrigins.push('http://localhost:3000');
}

app.use(cors({
    origin(origin, callback) {
        if (!origin || configuredOrigins.includes(origin)) {
            return callback(null, true);
        }
        return callback(new Error('Origin is not allowed by CORS'));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// fileUpload middleware removed globally to avoid conflict with multer
// It will be added to specific routes that need it in admin.js
app.use(morgan('dev')); // Logging

app.use(async (req, res, next) => {
    try {
        await initializeApp();
        next();
    } catch (error) {
        console.error('Application initialization failed:', error.message);
        res.status(503).json({ success: false, message: 'Service temporarily unavailable' });
    }
});

// Serve static files (uploads)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Public media is cached by browsers and must not consume the API rate-limit budget.
app.use('/api/media', mediaRoutes);

// Apply rate limiting to all API routes
app.use('/api', apiLimiter);

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/articles', articleRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/clinic', clinicRoutes);

// Health check
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'Nafsyetak API is running',
        timestamp: new Date().toISOString()
    });
});

// 404 handler
app.use(notFound);

// Error handler (must be last)
app.use(errorHandler);

// Start the HTTP listener only when running as a standalone Node process.
if (require.main === module) {
    const PORT = process.env.PORT || 5000;
    initializeApp()
        .then(() => {
            app.listen(PORT, () => {
                console.log(`Server running on port ${PORT}`);
                console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
            });
        })
        .catch((error) => {
            console.error('Server startup failed:', error.message);
            process.exit(1);
        });
}

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
    console.error('Unhandled Rejection:', err);
});

module.exports = app;
