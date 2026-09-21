import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { Container, Row, Col, Nav, Card } from 'react-bootstrap';
import axios from '../../api/axios';

// Import admin sub-pages (we'll create these)
import DashboardOverview from './DashboardOverview';
import Users from './Users';
import Bookings from './Bookings';
import ServicesManagement from './ServicesManagement';
import BlogManagement from './BlogManagement';
import Messages from './Messages';
import AILogs from './AILogs';
import AdminProfile from './AdminProfile';

const Dashboard = () => {
    const location = useLocation();

    const isActive = (path) => {
        return location.pathname === path || location.pathname.startsWith(path + '/');
    };

    return (
        <div className="min-vh-100" style={{ background: '#f8f9fa' }}>
            <Container fluid className="py-4">
                <Row>
                    {/* Sidebar */}
                    <Col md={3} lg={2} className="mb-4">
                        <Card className="border-0 shadow-sm sticky-top" style={{ top: '20px' }}>
                            <Card.Body className="p-0">
                                <div className="p-3 border-bottom text-white" style={{ background: 'var(--bg-gradient-primary)' }}>
                                    <h5 className="mb-0 fw-bold">لوحة التحكم</h5>
                                </div>
                                <Nav className="flex-column py-2">
                                    <Nav.Link
                                        as={Link}
                                        to="/admin"
                                        className={`px-4 py-3 fw-bold ${isActive('/admin') && location.pathname === '/admin' ? 'active-admin-link' : 'text-dark'}`}
                                        style={isActive('/admin') && location.pathname === '/admin' ? { background: 'var(--primary-blue-light)', color: 'var(--primary-blue)' } : {}}
                                    >
                                        نظرة عامة
                                    </Nav.Link>
                                    <Nav.Link
                                        as={Link}
                                        to="/admin/users"
                                        className={`px-4 py-3 fw-bold ${isActive('/admin/users') ? 'active-admin-link' : 'text-dark'}`}
                                        style={isActive('/admin/users') ? { background: 'var(--primary-blue-light)', color: 'var(--primary-blue)' } : {}}
                                    >
                                        المستخدمون
                                    </Nav.Link>
                                    <Nav.Link
                                        as={Link}
                                        to="/admin/bookings"
                                        className={`px-4 py-3 fw-bold ${isActive('/admin/bookings') ? 'active-admin-link' : 'text-dark'}`}
                                        style={isActive('/admin/bookings') ? { background: 'var(--primary-blue-light)', color: 'var(--primary-blue)' } : {}}
                                    >
                                        الحجوزات
                                    </Nav.Link>
                                    <Nav.Link
                                        as={Link}
                                        to="/admin/services"
                                        className={`px-4 py-3 fw-bold ${isActive('/admin/services') ? 'active-admin-link' : 'text-dark'}`}
                                        style={isActive('/admin/services') ? { background: 'var(--primary-blue-light)', color: 'var(--primary-blue)' } : {}}
                                    >
                                        الخدمات
                                    </Nav.Link>
                                    <Nav.Link
                                        as={Link}
                                        to="/admin/blog"
                                        className={`px-4 py-3 fw-bold ${isActive('/admin/blog') ? 'active-admin-link' : 'text-dark'}`}
                                        style={isActive('/admin/blog') ? { background: 'var(--primary-blue-light)', color: 'var(--primary-blue)' } : {}}
                                    >
                                        المدونة
                                    </Nav.Link>
                                    <Nav.Link
                                        as={Link}
                                        to="/admin/messages"
                                        className={`px-4 py-3 fw-bold ${isActive('/admin/messages') ? 'active-admin-link' : 'text-dark'}`}
                                        style={isActive('/admin/messages') ? { background: 'var(--primary-blue-light)', color: 'var(--primary-blue)' } : {}}
                                    >
                                        الرسائل
                                    </Nav.Link>
                                    <Nav.Link
                                        as={Link}
                                        to="/admin/settings"
                                        className={`px-4 py-3 fw-bold ${isActive('/admin/settings') ? 'active-admin-link' : 'text-dark'}`}
                                        style={isActive('/admin/settings') ? { background: 'var(--primary-blue-light)', color: 'var(--primary-blue)' } : {}}
                                    >
                                        الإعدادات والملف الشخصي
                                    </Nav.Link>
                                    <div className="border-top my-2 mx-3"></div>
                                    <Nav.Link
                                        as={Link}
                                        to="/"
                                        className="px-4 py-3 text-muted fw-bold"
                                    >
                                        العودة للموقع
                                    </Nav.Link>
                                </Nav>
                            </Card.Body>
                        </Card>
                    </Col>

                    {/* Main Content */}
                    <Col md={9} lg={10}>
                        <Routes>
                            <Route index element={<DashboardOverview />} />
                            <Route path="users" element={<Users />} />
                            <Route path="bookings" element={<Bookings />} />
                            <Route path="services" element={<ServicesManagement />} />
                            <Route path="blog" element={<BlogManagement />} />
                            <Route path="messages" element={<Messages />} />
                            <Route path="settings" element={<AdminProfile />} />
                            <Route path="ai-logs" element={<AILogs />} />
                        </Routes>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default Dashboard;
