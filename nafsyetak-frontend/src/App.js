import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { AuthProvider } from './context/AuthContext';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';
import SeoManager from './components/SeoManager';

// Public Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import { Services, ServiceDetail, About, Contact, Blog, BlogArticle, FAQ, Booking, Profile } from './pages/PlaceholderPages';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';

import { useTranslation } from 'react-i18next';
import { useEffect } from 'react';

function App() {
    const { i18n } = useTranslation();

    useEffect(() => {
        document.dir = i18n.dir();
        document.documentElement.lang = i18n.language;
    }, [i18n, i18n.language]);

    return (
        <AuthProvider>
            <Router>
                <SeoManager />
                <div className="d-flex flex-column min-vh-100">
                    <Navbar />
                    <main className="flex-grow-1">
                        <Routes>
                            {/* Public Routes */}
                            <Route path="/" element={<Home />} />
                            <Route path="/login" element={<Login />} />
                            <Route path="/signup" element={<Signup />} />
                            <Route path="/forgot-password" element={<ForgotPassword />} />
                            <Route path="/reset-password/:token" element={<ResetPassword />} />
                            <Route path="/services" element={<Services />} />
                            <Route path="/services/:id" element={<ServiceDetail />} />
                            <Route path="/about" element={<About />} />
                            <Route path="/contact" element={<Contact />} />
                            <Route path="/blog" element={<Blog />} />
                            <Route path="/blog/:slug" element={<BlogArticle />} />
                            <Route path="/faq" element={<FAQ />} />

                            {/* Protected Routes */}
                            <Route path="/book" element={<ProtectedRoute><Booking /></ProtectedRoute>} />
                            <Route path="/services/:id/book" element={<ProtectedRoute><Booking /></ProtectedRoute>} />
                            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

                            {/* Admin Routes */}
                            <Route path="/admin/*" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
                        </Routes>
                    </main>
                    <Footer />
                    <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />
                </div>
            </Router>
        </AuthProvider>
    );
}

export default App;
