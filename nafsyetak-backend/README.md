# Nafsyetak Backend API

Backend REST API for Nafsyetak Mental Health Clinic built with Node.js, Express, and MongoDB.

## Features

- 🔐 JWT Authentication & Authorization
- 👥 User Management
- 📅 Smart Booking System with Double-Booking Prevention
- 🤖 AI-Powered Mental Health Chatbot (Groq API)
- 🎨 AI-Generated Infographics & Mood Visualizations
- 📝 Blog/Articles Management
- 💬 Contact Form System
- 👨‍💼 Comprehensive Admin Dashboard
- 🛡️ Security (Helmet, CORS, Rate Limiting)

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB + Mongoose
- **Authentication**: JWT + bcrypt
- **AI**: Groq API (Llama 3.3 70B)
- **File Upload**: Multer
- **Security**: Helmet, express-rate-limit
- **Validation**: express-validator

## Prerequisites

- Node.js >= 14.x
- MongoDB >= 4.x
- Groq API Key

## Installation

1. **Navigate to backend directory**:
   ```bash
   cd nafsyetak-backend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Create .env file in the backend root directory**:
   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables in .env**:
   ```env
   # Server
   PORT=5000
   NODE_ENV=development

   # MongoDB
   MONGODB_URI=mongodb://localhost:27017/nafsyetak

   # JWT
   JWT_SECRET=your-super-secret-jwt-key-change-this
   JWT_EXPIRE=7d

   # Groq AI
   GROQ_API_KEY=your-groq-api-key
   GROQ_MODEL=llama-3.3-70b-versatile
   GROQ_API_URL=https://api.groq.com/openai/v1/chat/completions

   # Admin Account (change on first login!)
   ADMIN_DEFAULT_EMAIL=your-private-admin-email
   ADMIN_DEFAULT_PASSWORD=use-a-strong-unique-password

   # Frontend
   FRONTEND_URL=http://localhost:3000
   PASSWORD_RESET_FRONTEND_URL=http://localhost:3000

   # Password recovery email (Gmail requires an App Password)
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=465
   SMTP_SECURE=true
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-google-app-password
   RESET_FROM_EMAIL=your-email@gmail.com
   ```

5. **Start MongoDB** (if not running):
   ```bash
   mongod
   ```

6. **Run the server**:
   ```bash
   # Development (with nodemon)
   npm run dev

   # Production
   npm start
   ```

The API will be available at `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/forgot-password` - Email a single-use password reset link
- `PATCH /api/auth/reset-password/:token` - Reset a forgotten password
- `GET /api/auth/me` - Get current user (Protected)
- `PATCH /api/auth/profile` - Update profile (Protected)
- `PATCH /api/auth/password` - Change password (Protected)

### Services
- `GET /api/services` - Get all services
- `GET /api/services/:id` - Get service by ID
- `POST /api/services` - Create service (Admin)
- `PATCH /api/services/:id` - Update service (Admin)
- `DELETE /api/services/:id` - Delete service (Admin)

### Bookings
- `GET /api/bookings/available-slots` - Get available time slots
- `POST /api/bookings` - Create booking (Protected)
- `GET /api/bookings/mine` - Get user's bookings (Protected)
- `PATCH /api/bookings/:id/cancel` - Cancel booking (Protected)
- `GET /api/bookings` - Get all bookings (Admin)
- `PATCH /api/bookings/:id` - Update booking status (Admin)
- `POST /api/bookings/admin` - Manually create booking (Admin)

### Blog/Articles
- `GET /api/articles` - Get published articles
- `GET /api/articles/:slug` - Get article by slug
- `POST /api/articles` - Create article (Admin)
- `PATCH /api/articles/:id` - Update article (Admin)
- `DELETE /api/articles/:id` - Delete article (Admin)
- `POST /api/articles/ai-assist` - AI content generation (Admin)

### Contact
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all messages (Admin)
- `PATCH /api/contact/:id` - Update message (Admin)
- `DELETE /api/contact/:id` - Delete message (Admin)

### AI Features
- `POST /api/ai/chat` - Mental health chatbot
- `POST /api/ai/infographic` - Generate infographic
- `POST /api/ai/mood` - Generate mood visualization
- `POST /api/ai/tips` - Generate wellness tips
- `GET /api/ai/history` - Get AI history (Protected)
- `GET /api/ai/logs` - Get AI logs (Admin)

### Admin
- `GET /api/admin/dashboard` - Dashboard statistics (Admin)
- `GET /api/admin/users` - Get all users (Admin)
- `PATCH /api/admin/users/:id` - Update user (Admin)
- `DELETE /api/admin/users/:id` - Delete user (Admin)
- `GET /api/admin/settings` - Get clinic settings (Admin)
- `PATCH /api/admin/settings` - Update settings (Admin)
- `PATCH /api/admin/password` - Change admin password (Admin)

## Admin Setup

The initial admin account is seeded only when both admin environment variables
are configured. Keep those values in the hosting provider's secret store and
never commit them to source control.

## Project Structure

```
nafsyetak-backend/
├── controllers/        # Route handlers
├── middleware/         # Auth, validation, rate limiting, error handling
├── models/            # Mongoose schemas
├── routes/            # API routes
├── services/          # Business logic (Groq AI, SVG generation)
├── utils/             # Helper functions (seed admin)
├── uploads/           # File uploads directory
├── server.js          # Express app entry point
├── package.json
└── .env              # Environment variables
```

## Database Models

- **User**: User accounts with authentication
- **Service**: Therapy services offered
- **Booking**: Appointment bookings with slot management
- **Article**: Blog articles/posts
- **ContactMessage**: Contact form submissions
- **AIQuestion**: AI interaction logs
- **ClinicSettings**: Clinic configuration

## Security Features

- Password hashing with bcrypt
- JWT-based authentication
- Role-based access control (user/admin)
- Rate limiting on sensitive endpoints
- Helmet security headers
- CORS configuration
- Input validation
- MongoDB injection prevention

## Testing

```bash
npm test
```

## License

MIT
