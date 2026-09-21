import React, { useState, useEffect } from 'react';
import { Row, Col, Card, ListGroup, Spinner } from 'react-bootstrap';
import axios from '../../api/axios';

const DashboardOverview = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboardStats();
    }, []);

    const fetchDashboardStats = async () => {
        try {
            const response = await axios.get('/admin/dashboard');
            setStats(response.data);
        } catch (error) {
            console.error('Error fetching dashboard stats:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="text-center py-5">
                <Spinner animation="border" variant="primary" />
                <p className="mt-3">جاري تحميل البيانات...</p>
            </div>
        );
    }

    return (
        <div>
            <h2 className="fw-bold mb-4">نظرة عامة</h2>

            {/* Stats Cards */}
            <Row className="mb-4">
                <Col md={6} lg={4} className="mb-3">
                    <Card className="border-0 shadow-sm text-white" style={{ background: 'var(--bg-gradient-primary)', borderRadius: '15px' }}>
                        <Card.Body>
                            <div className="d-flex justify-content-between align-items-center">
                                <div>
                                    <p className="mb-1" style={{ fontSize: '0.9rem', fontWeight: '500', color: 'white' }}>إجمالي المستخدمين</p>
                                    <h3 className="mb-0 fw-bold">{stats?.stats?.totalUsers || 0}</h3>
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>

                <Col md={6} lg={4} className="mb-3">
                    <Card className="border-0 shadow-sm text-white" style={{ background: 'var(--bg-gradient-secondary)', borderRadius: '15px' }}>
                        <Card.Body>
                            <div className="d-flex justify-content-between align-items-center">
                                <div>
                                    <p className="mb-1" style={{ fontSize: '0.9rem', fontWeight: '500', color: 'white' }}>إجمالي المديرين</p>
                                    <h3 className="mb-0 fw-bold">{stats?.stats?.totalAdmins || 0}</h3>
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>

                <Col md={6} lg={4} className="mb-3">
                    <Card className="border-0 shadow-sm text-white" style={{ background: 'var(--primary-teal)', borderRadius: '15px' }}>
                        <Card.Body>
                            <div className="d-flex justify-content-between align-items-center">
                                <div>
                                    <p className="mb-1" style={{ fontSize: '0.9rem', fontWeight: '500', color: 'white' }}>إجمالي الحجوزات</p>
                                    <h3 className="mb-0 fw-bold">{stats?.stats?.totalBookings || 0}</h3>
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <Row className="mb-4">
                <Col md={6} lg={4} className="mb-3">
                    <Card className="border-0 shadow-sm text-white" style={{ background: 'var(--primary-blue)', borderRadius: '15px' }}>
                        <Card.Body>
                            <div className="d-flex justify-content-between align-items-center">
                                <div>
                                    <p className="mb-1" style={{ fontSize: '0.9rem', fontWeight: '500', color: 'white' }}>الرسائل غير المقروءة</p>
                                    <h3 className="mb-0 fw-bold">{stats?.stats?.unreadMessages || 0}</h3>
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>

                <Col md={6} lg={4} className="mb-3">
                    <Card className="border-0 shadow-sm text-white" style={{ background: 'var(--bg-gradient-primary)', borderRadius: '15px' }}>
                        <Card.Body>
                            <div className="d-flex justify-content-between align-items-center">
                                <div>
                                    <p className="mb-1" style={{ fontSize: '0.9rem', fontWeight: '500', color: 'white' }}>إجمالي المقالات</p>
                                    <h3 className="mb-0 fw-bold">{stats?.stats?.totalArticles || 0}</h3>
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>

                {/* <Col md={6} lg={4} className="mb-3">
                    <Card className="border-0 shadow-sm text-white" style={{ background: 'var(--primary-teal)', borderRadius: '15px' }}>
                        <Card.Body>
                            <div className="d-flex justify-content-between align-items-center">
                                <div>
                                    <p className="mb-1 opacity-75">استفسارات AI</p>
                                    <h3 className="mb-0 fw-bold">{stats?.stats?.totalAIQuestions || 0}</h3>
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col> */}
            </Row>

            <Row>
                {/* Recent Bookings */}
                <Col lg={6} className="mb-4">
                    <Card className="border-0 shadow-sm h-100">
                        <Card.Body>
                            <h5 className="fw-bold mb-3">أحدث الحجوزات</h5>
                            {stats?.recentBookings && stats.recentBookings.length > 0 ? (
                                <ListGroup variant="flush">
                                    {stats.recentBookings.map(booking => (
                                        <ListGroup.Item key={booking._id} className="px-0">
                                            <div className="d-flex justify-content-between">
                                                <div>
                                                    <strong>{booking.user?.name}</strong>
                                                    <p className="mb-0 small text-muted">
                                                        {booking.service?.name} - {new Date(booking.date).toLocaleDateString('ar-EG')}
                                                    </p>
                                                </div>
                                                <span className={`badge bg-${booking.status === 'confirmed' ? 'success' :
                                                    booking.status === 'pending' ? 'warning' :
                                                        booking.status === 'cancelled' ? 'danger' : 'secondary'
                                                    }`}>
                                                    {booking.status}
                                                </span>
                                            </div>
                                        </ListGroup.Item>
                                    ))}
                                </ListGroup>
                            ) : (
                                <p className="text-muted">لا توجد حجوزات</p>
                            )}
                        </Card.Body>
                    </Card>
                </Col>

                {/* Recent Messages */}
                <Col lg={6} className="mb-4">
                    <Card className="border-0 shadow-sm h-100">
                        <Card.Body>
                            <h5 className="fw-bold mb-3">أحدث الرسائل</h5>
                            {stats?.recentMessages && stats.recentMessages.length > 0 ? (
                                <ListGroup variant="flush">
                                    {stats.recentMessages.map(message => (
                                        <ListGroup.Item key={message._id} className="px-0">
                                            <div>
                                                <strong>{message.name}</strong>
                                                <p className="mb-0 small text-muted">
                                                    {message.subject}
                                                </p>
                                                <p className="mb-0 small text-muted">
                                                    {new Date(message.createdAt).toLocaleDateString('ar-EG')}
                                                </p>
                                            </div>
                                        </ListGroup.Item>
                                    ))}
                                </ListGroup>
                            ) : (
                                <p className="text-muted">لا توجد رسائل</p>
                            )}
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            {/* Additional Stats */}
            <Row>
                <Col lg={12}>
                    <Card className="border-0 shadow-sm">
                        <Card.Body>
                            <h5 className="fw-bold mb-3">إحصائيات إضافية</h5>
                            <Row>
                                <Col md={6} className="mb-3">
                                    <p className="mb-1 text-muted" style={{ fontSize: '0.95rem', fontWeight: '500' }}>عدد الخدمات المتاحة</p>
                                    <h4 className="fw-bold" style={{ color: 'var(--primary-blue)' }}>{stats?.stats?.totalServices || 0}</h4>
                                </Col>
                                {/* <Col md={6} className="mb-3">
                                    <p className="mb-1 text-muted">استفسارات الذكاء الاصطناعي</p>
                                    <h4>{stats?.stats?.totalAIQuestions || 0}</h4>
                                </Col> */}
                            </Row>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default DashboardOverview;
