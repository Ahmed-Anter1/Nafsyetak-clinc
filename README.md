# Nafsyetak - Full Mental Health Clinic Website

Complete full-stack mental health clinic application with React frontend, Node.js backend, MongoDB database, and advanced AI features.

## 🎯 Project Status

### ✅ Completed - Backend (100%)
- ✅ Node.js + Express server setup
- ✅ MongoDB integration with 7 models
- ✅ JWT authentication & authorization
- ✅ All API routes and controllers
- ✅ Groq AI integration (Llama 3.3 70B)
- ✅ SVG generator for infographics
- ✅ Booking system with atomic double-booking prevention
- ✅ Security middleware (rate limiting, validation)
- ✅ Admin dashboard API endpoints

### 🚧 In Progress - Frontend (40%)
- ✅ React project setup
- ✅ Bootstrap + custom CSS design system
- ✅ API integration layer
- ✅ Authentication context
- ✅ Protected routes
- ✅ Main App routing structure
- ⏳ Page components (need implementation)
- ⏳ AI interaction UI
- ⏳ Admin dashboard UI

## 📁 Project Structure

```
nafsyetak/
├── nafsyetak-backend/          # ✅ COMPLETE
│   ├── controllers/            # All 7 controllers implemented
│   ├── models/                 # All 7 MongoDB models
│   ├── routes/                 # All API routes
│   ├── middleware/             # Auth, validation, rate limiting
│   ├── services/               # Groq AI, SVG generator
│   ├── utils/                  # Admin seeding
│   ├── server.js               # Express server
│   └── package.json
│
└── nafsyetak-frontend/         # 🚧 IN PROGRESS
    ├── public/                 # HTML template
    ├── src/
    │   ├── api/                # ✅ Axios setup
    │   ├── components/         # ⏳ Navbar, Footer, etc.
    │   ├── context/            # ✅ AuthContext
    │   ├── hooks/              # ✅ useAuth
    │   ├── pages/              # ⏳ All page components
    │   │   └── admin/          # ⏳ Admin dashboard
    │   ├── App.js              # ✅ Main router
    │   ├── index.js            # ✅ Entry point
    │   └── index.css           # ✅ Design system
    └── package.json            # ✅ Dependencies
```

## 🚀 Quick Start

### Backend Setup

1. **Navigate to backend**:
   ```bash
   cd nafsyetak-backend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Create `.env` file** (copy from .env.example):
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/nafsyetak
   JWT_SECRET=your-secret-key-here
   GROQ_API_KEY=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
   GROQ_MODEL=llama-3.3-70b-versatile
   ADMIN_DEFAULT_EMAIL=admin@nafsyetak.com
   ADMIN_DEFAULT_PASSWORD=ChangeThisPassword123!
   FRONTEND_URL=http://localhost:3000
   ```

4. **Start MongoDB**:
   ```bash
   mongod
   ```

5. **Run backend**:
   ```bash
   npm run dev
   ```

Backend will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend**:
   ```bash
   cd nafsyetak-frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Create `.env` file**:
   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   ```

4. **Run frontend**:
   ```bash
   npm start
   ```

Frontend will run on `http://localhost:3000`

## 🔑 Default Admin Credentials

- **Email**: admin@nafsyetak.com
- **Password**: ChangeThisPassword123!

⚠️ **IMPORTANT**: Change this password immediately after first login!

## 📝 What's Next - Frontend Components Needed

To complete the frontend, you'll need to create the following components:

### Core Components
- `Navbar.js` - Navigation with logo, links, auth buttons
- `Footer.js` - Footer with links and social media
- `LoadingSpinner.js` - Reusable loading component

### Pages
- `Home.js` - Hero section, services grid, CTAs
- `Login.js` - Login form
- `Signup.js` - Registration form
- `Services.js` - Services listing
- `ServiceDetail.js` - Individual service details
- `Booking.js` - Multi-step booking (select service, date, time)
- `Profile.js` - User profile and bookings
- `About.js` - About us page
- `Contact.js` - Contact form
- `Blog.js` - Blog articles listing
- `BlogArticle.js` - Single article view
- `FAQ.js` - FAQ with AI chatbot

### AI Components
- `AIChatbot.js` - Mental health chatbot UI
- `AITabs.js` - Tabbed interface (Chat, Visuals, Tips)
- `InfographicGenerator.js` - Generate and display infographics
- `MoodVisualizer.js` - Mood selection and visualization
- `TipsGenerator.js` - Wellness tips display

### Admin Dashboard
- `admin/Dashboard.js` - Statistics and overview
- `admin/Users.js` - User management
- `admin/Bookings.js` - Booking management
- `admin/Services.js` - Service CRUD
- `admin/BlogManagement.js` - Blog/article management
- `admin/Messages.js` - Contact messages
- `admin/AILogs.js` - AI interaction logs
- `admin/Settings.js` - Clinic settings

## 🎨 Design System

The CSS design system is complete with:
- Mental health-focused color palette (calming blues, greens, purples)
- Modern typography (Inter for UI, Merriweather for content)
- Smooth transitions and animations
- Responsive design
- Card styles, forms, buttons
- Utility classes

## 🤖 AI Features

**Backend Implementation**: ✅ Complete

### Available AI Endpo ints:
- `POST /api/ai/chat` - Mental health conversational assistant
- `POST /api/ai/infographic` - Generate educational infographics
- `POST /api/ai/mood` - Generate mood-based visualizations
- `POST /api/ai/tips` - Generate wellness tips

### Frontend AI Integration:
Each AI component should:
1. Call the respective API endpoint
2. Display loading state
3. Show generated content (text or SVG)
4. Provide download option for images
5. Save to user history

## 📊 Backend API Endpoints

### Authentication
- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `PATCH /api/auth/profile`
- `PATCH /api/auth/password`

### Services
- `GET /api/services`
- `GET /api/services/:id`
- `POST /api/services` (Admin)
- `PATCH /api/services/:id` (Admin)
- `DELETE /api/services/:id` (Admin)

### Bookings
- `GET /api/bookings/available-slots`
- `POST /api/bookings`
- `GET /api/bookings/mine`
- `PATCH /api/bookings/:id/cancel`
- `GET /api/bookings` (Admin)
- `PATCH /api/bookings/:id` (Admin)
- `POST /api/bookings/admin` (Admin)

### Blog
- `GET /api/articles`
- `GET /api/articles/:slug`
- `POST /api/articles` (Admin)
- `PATCH /api/articles/:id` (Admin)
- `DELETE /api/articles/:id` (Admin)
- `POST /api/articles/ai-assist` (Admin)

### Contact
- `POST /api/contact`
- `GET /api/contact` (Admin)
- `PATCH /api/contact/:id` (Admin)
- `DELETE /api/contact/:id` (Admin)

### Admin
- `GET /api/admin/dashboard`
- `GET /api/admin/users`
- `PATCH /api/admin/users/:id`
- `DELETE /api/admin/users/:id`
- `GET /api/admin/settings`
- `PATCH /api/admin/settings`
- `PATCH /api/admin/password`

## 🔒 Security Features

- ✅ JWT authentication
- ✅ Password hashing (bcrypt)
- ✅ Role-based access control
- ✅ Rate limiting (different limits for different endpoints)
- ✅ Input validation
- ✅ CORS configuration
- ✅ Helmet security headers
- ✅ MongoDB injection prevention

## 🗄️ Database Models

1. **User** - User accounts with roles
2. **Service** - Therapy services
3. **Booking** - Appointments with atomic prevention
4. **Article** - Blog posts
5. **ContactMessage** - Contact form submissions
6. **AIQuestion** - AI interaction logs
7. **ClinicSettings** - Clinic configuration

## 📚 Tech Stack

### Backend
- Node.js + Express
- MongoDB + Mongoose
- JWT + bcrypt
- Groq API (Llama 3.3 70B)
- Multer (file uploads)
- Rate limiting
- Validation

### Frontend
- React 18
- React Router v6
- React Bootstrap
- Axios
- React Hook Form
- React Toastify
- Recharts (admin dashboard)
- Date-fns

## 🎯 Next Steps

1. **Complete Frontend Pages**: Implement all page components listed above
2. **AI UI Integration**: Create interactive AI components
3. **Admin Dashboard**: Build complete admin interface
4. **Testing**: Test all features end-to-end
5. **Deployment**: Prepare for production deployment

## 📖 Development Guide

### Creating a New Page

``javascript
import React from 'react';
import { Container } from 'react-bootstrap';

const PageName = () => {
  return (
    <Container className="my-5">
      <h1>Page Title</h1>
      {/* Your content */}
    </Container>
  );
};

export default PageName;
```

### Making API Calls

```javascript
import axios from './api/axios';

// GET request
const data = await axios.get('/endpoint');

// POST request
const response = await axios.post('/endpoint', { data });
```

### Using Authentication

```javascript
import { useAuth } from './hooks/useAuth';

const Component = () => {
  const { user, token, isAuthenticated, login, logout } = useAuth();
  
  // Use authentication state
};
```

## 🐛 Troubleshooting

### Backend Issues
- Make sure MongoDB is running
- Check .env file configuration
- Verify Groq API key is valid

### Frontend Issues
- Check API_URL in frontend .env
- Clear browser localStorage if auth issues
- Verify backend is running on port 5000

## 📄 License

MIT

---

**Project Status**: Backend Complete (100%), Frontend In Progress (40%)
**Estimated Time to Complete Frontend**: 6-8 hours for remaining components
