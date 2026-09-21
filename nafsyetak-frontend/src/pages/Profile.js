import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, ListGroup, Badge, Spinner, Alert, Modal, Form } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import axios from '../api/axios';
import { useAuth } from '../hooks/useAuth';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';

const Profile = () => {
    const { t, i18n } = useTranslation();
    const { user, logout } = useAuth();
    const [bookings, setBookings] = useState([]);
    const [loadingBookings, setLoadingBookings] = useState(true);
    const [showEditModal, setShowEditModal] = useState(false);
    const [editForm, setEditForm] = useState({
        name: '',
        phone: ''
    });
    const [updating, setUpdating] = useState(false);

    useEffect(() => {
        if (user) {
            setEditForm({
                name: user.name,
                phone: user.phone || ''
            });
        }
        fetchBookings();
    }, [user]);

    const fetchBookings = async () => {
        try {
            const response = await axios.get('/bookings/mine');
            setBookings(response.data.bookings);
        } catch (error) {
            console.error('Error fetching bookings:', error);
            toast.error(t('profile_page.messages.fetch_error'));
        } finally {
            setLoadingBookings(false);
        }
    };

    const handleCancelBooking = async (bookingId) => {
        if (!window.confirm(t('profile_page.cancel_confirm'))) {
            return;
        }

        try {
            await axios.patch(`/bookings/${bookingId}/cancel`);
            toast.success(t('profile_page.messages.cancel_success'));
            fetchBookings(); // Refresh bookings
        } catch (error) {
            console.error('Error cancelling booking:', error);
            toast.error(error.response?.data?.message || t('profile_page.messages.cancel_error'));
        }
    };

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        setUpdating(true);

        try {
            await axios.patch('/auth/profile', editForm);
            toast.success(t('profile_page.messages.update_success'));
            setShowEditModal(false);
            // Reload page to get updated user data
            window.location.reload();
        } catch (error) {
            console.error('Error updating profile:', error);
            toast.error(error.response?.data?.message || t('profile_page.messages.update_error'));
        } finally {
            setUpdating(false);
        }
    };

    const getStatusBadge = (status) => {
        const statusConfig = {
            confirmed: { variant: 'success', text: t('profile_page.status.confirmed') },
            pending: { variant: 'warning', text: t('profile_page.status.pending') },
            cancelled: { variant: 'danger', text: t('profile_page.status.cancelled') },
            completed: { variant: 'secondary', text: t('profile_page.status.completed') }
        };

        const config = statusConfig[status] || { variant: 'secondary', text: status };
        return <Badge bg={config.variant}>{config.text}</Badge>;
    };

    const upcomingBookings = bookings.filter(b =>
        ['confirmed', 'pending'].includes(b.status) && new Date(b.date) >= new Date()
    );

    const pastBookings = bookings.filter(b =>
        b.status === 'completed' || b.status === 'cancelled' || new Date(b.date) < new Date()
    );

    return (
        <div>
            {/* Header */}
            <section className="page-header" style={{
                background: 'var(--bg-gradient-primary)',
                padding: '5rem 0 4rem'
            }}>
                <Container>
                    <h1 className="display-5 fw-bold text-white text-center">{t('profile_page.title')}</h1>
                </Container>
            </section>

            <Container className="my-5">
                <Row>
                    {/* User Info Sidebar */}
                    <Col lg={4} className="mb-4">
                        <Card className="border-0 shadow-sm sticky-top" style={{ top: '100px', borderRadius: '20px' }}>
                            <Card.Body className="p-4 text-center">
                                <div className="mb-4 mx-auto d-flex align-items-center justify-content-center"
                                    style={{
                                        width: '100px',
                                        height: '100px',
                                        background: 'var(--gray-100)',
                                        borderRadius: '50%',
                                        color: 'var(--gray-400)',
                                        fontSize: '3rem'
                                    }}>
                                    <i className="bi bi-person"></i>
                                </div>
                                <h4 className="fw-bold mb-1">{user?.name}</h4>
                                <p className="text-muted mb-4">{user?.email}</p>
                                {user?.phone && (
                                    <p className="text-muted mb-4 small">
                                        <i className="bi bi-telephone me-2"></i> {user.phone}
                                    </p>
                                )}

                                <div className="d-grid gap-3">
                                    <Button
                                        variant="light"
                                        className="py-3 fw-bold border-0 shadow-sm"
                                        style={{ borderRadius: '12px', color: 'var(--primary-blue)' }}
                                        onClick={() => setShowEditModal(true)}
                                    >
                                        {t('profile_page.edit_profile')}
                                    </Button>
                                    <Button
                                        as={Link}
                                        to="/book"
                                        className="py-3 fw-bold border-0 text-white shadow"
                                        style={{
                                            background: 'var(--bg-gradient-primary)',
                                            borderRadius: '12px'
                                        }}
                                    >
                                        {t('profile_page.book_new')}
                                    </Button>
                                    <Button
                                        variant="link"
                                        className="text-danger fw-bold text-decoration-none mt-2"
                                        onClick={logout}
                                    >
                                        {t('profile_page.logout')}
                                    </Button>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>

                    {/* Bookings Section */}
                    <Col lg={8}>
                        {/* Upcoming Bookings */}
                        <Card className="border-0 shadow-sm mb-4">
                            <Card.Body className="p-4">
                                <h4 className="fw-bold mb-4">{t('profile_page.upcoming_bookings')}</h4>

                                {loadingBookings ? (
                                    <div className="text-center py-4">
                                        <Spinner animation="border" />
                                    </div>
                                ) : upcomingBookings.length === 0 ? (
                                    <Alert variant="info">
                                        {t('profile_page.no_upcoming')}
                                        <Link to="/book" className="alert-link ms-1">{t('profile_page.book_now')}</Link>
                                    </Alert>
                                ) : (
                                    <ListGroup variant="flush">
                                        {upcomingBookings.map(booking => (
                                            <ListGroup.Item key={booking._id} className="px-0">
                                                <div className="d-flex justify-content-between align-items-start mb-2">
                                                    <div className="flex-grow-1">
                                                        <h6 className="fw-bold mb-1">
                                                            {booking.service?.name || t('profile_page.deleted_service')}
                                                        </h6>
                                                        <p className="mb-1 text-muted small">
                                                            📅 {new Date(booking.date).toLocaleDateString(i18n.language === 'ar' ? 'ar-EG' : 'en-US', {
                                                                weekday: 'long',
                                                                year: 'numeric',
                                                                month: 'long',
                                                                day: 'numeric'
                                                            })}
                                                        </p>
                                                        <p className="mb-1 text-muted small">
                                                            🕐 {booking.time}
                                                        </p>
                                                        {booking.notes && (
                                                            <p className="mb-1 text-muted small">
                                                                📝 {booking.notes}
                                                            </p>
                                                        )}
                                                    </div>
                                                    <div className="text-end">
                                                        {getStatusBadge(booking.status)}
                                                    </div>
                                                </div>

                                                {booking.status !== 'cancelled' && (
                                                    <Button
                                                        variant="outline-danger"
                                                        size="sm"
                                                        onClick={() => handleCancelBooking(booking._id)}
                                                    >
                                                        {t('profile_page.cancel_booking')}
                                                    </Button>
                                                )}
                                            </ListGroup.Item>
                                        ))}
                                    </ListGroup>
                                )}
                            </Card.Body>
                        </Card>

                        {/* Past Bookings */}
                        <Card className="border-0 shadow-sm">
                            <Card.Body className="p-4">
                                <h4 className="fw-bold mb-4">{t('profile_page.past_bookings')}</h4>

                                {loadingBookings ? (
                                    <div className="text-center py-4">
                                        <Spinner animation="border" />
                                    </div>
                                ) : pastBookings.length === 0 ? (
                                    <Alert variant="info">
                                        {t('profile_page.no_past')}
                                    </Alert>
                                ) : (
                                    <ListGroup variant="flush">
                                        {pastBookings.map(booking => (
                                            <ListGroup.Item key={booking._id} className="px-0 opacity-75">
                                                <div className="d-flex justify-content-between align-items-start">
                                                    <div>
                                                        <h6 className="fw-bold mb-1">
                                                            {booking.service?.name || t('profile_page.deleted_service')}
                                                        </h6>
                                                        <p className="mb-0 text-muted small">
                                                            {new Date(booking.date).toLocaleDateString(i18n.language === 'ar' ? 'ar-EG' : 'en-US')} - {booking.time}
                                                        </p>
                                                    </div>
                                                    <div>
                                                        {getStatusBadge(booking.status)}
                                                    </div>
                                                </div>
                                            </ListGroup.Item>
                                        ))}
                                    </ListGroup>
                                )}
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>

            {/* Edit Profile Modal */}
            <Modal show={showEditModal} onHide={() => setShowEditModal(false)} centered>
                <Modal.Header closeButton>
                    <Modal.Title>{t('profile_page.modal.title')}</Modal.Title>
                </Modal.Header>
                <Form onSubmit={handleUpdateProfile}>
                    <Modal.Body>
                        <Form.Group className="mb-3">
                            <Form.Label>{t('profile_page.modal.name_label')}</Form.Label>
                            <Form.Control
                                type="text"
                                value={editForm.name}
                                onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                                required
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>{t('profile_page.modal.phone_label')}</Form.Label>
                            <Form.Control
                                type="tel"
                                value={editForm.phone}
                                onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                                placeholder={t('profile_page.modal.phone_placeholder')}
                            />
                        </Form.Group>

                        <Form.Group>
                            <Form.Label>{t('profile_page.modal.email_label')}</Form.Label>
                            <Form.Control
                                type="email"
                                value={user?.email}
                                disabled
                            />
                            <Form.Text className="text-muted">
                                {t('profile_page.modal.email_hint')}
                            </Form.Text>
                        </Form.Group>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={() => setShowEditModal(false)}>
                            {t('profile_page.modal.cancel')}
                        </Button>
                        <Button variant="primary" type="submit" disabled={updating}>
                            {updating ? t('profile_page.modal.saving') : t('profile_page.modal.save')}
                        </Button>
                    </Modal.Footer>
                </Form>
            </Modal>
        </div>
    );
};

export default Profile;
