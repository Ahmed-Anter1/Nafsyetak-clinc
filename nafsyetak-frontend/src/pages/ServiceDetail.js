import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, ListGroup, Spinner, Alert } from 'react-bootstrap';
import { Link, useParams, useNavigate } from 'react-router-dom';
import axios from '../api/axios';
import { useAuth } from '../hooks/useAuth';
import { useTranslation } from 'react-i18next';

const BACKEND_URL = process.env.REACT_APP_API_URL?.replace('/api', '') || 'http://localhost:5000';

const ServiceDetail = () => {
    const { t } = useTranslation();
    const { id } = useParams();
    const navigate = useNavigate();
    const { isAuthenticated } = useAuth();
    const [service, setService] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchServiceDetail();
    }, [id]);

    const fetchServiceDetail = async () => {
        try {
            const response = await axios.get(`/services/${id}`);
            setService(response.data.service);
        } catch (error) {
            console.error('Error fetching service:', error);
            setError(t('service_detail.error_loading'));
        } finally {
            setLoading(false);
        }
    };

    const handleBooking = () => {
        if (!isAuthenticated) {
            navigate('/login', { state: { from: `/services/${id}/book` } });
        } else {
            navigate(`/services/${id}/book`);
        }
    };

    const serviceIcons = {
        individual: '👤',
        couples: '💑',
        family: '👨‍👩‍👧‍👦',
        package: '📦'
    };

    const getCategoryName = (category) => {
        return t(`service_detail.category_names.${category}`, { defaultValue: category });
    };

    const getWhoIsFor = (category) => {
        return t(`service_detail.for_${category}`, { defaultValue: '' });
    };

    if (loading) {
        return (
            <Container className="my-5 text-center">
                <Spinner animation="border" variant="primary" />
                <p className="mt-3">{t('service_detail.loading')}</p>
            </Container>
        );
    }

    if (error || !service) {
        return (
            <Container className="my-5">
                <Alert variant="danger">{error || t('service_detail.not_found')}</Alert>
                <Button as={Link} to="/services" variant="primary">
                    {t('service_detail.back_to_services')}
                </Button>
            </Container>
        );
    }

    return (
        <div>
            {/* Service Header */}
            <section className="page-header" style={{
                background: 'var(--bg-gradient-primary)',
                padding: '5rem 0 4rem',
                marginBottom: '3rem',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <Container>
                    <div className="text-center">
                        {service.image ? (
                            <div className="mb-4 d-inline-block shadow-lg" style={{ borderRadius: '20px', overflow: 'hidden', border: '5px solid white' }}>
                                <img
                                    src={`${BACKEND_URL}${service.image}`}
                                    alt={service.name}
                                    style={{ width: '300px', height: '300px', objectFit: 'cover' }}
                                />
                            </div>
                        ) : (
                            <div className="mb-4 d-inline-block bg-white shadow-lg p-5" style={{ borderRadius: '50%', width: '200px', height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <span style={{ fontSize: '5rem' }}>💚</span>
                            </div>
                        )}
                        <h1 className="display-4 fw-bold mb-3 text-white">{service.name}</h1>
                        <span className="badge fs-5 px-4 py-2 border-0" style={{ background: 'var(--bg-gradient-primary)', color: 'white', borderRadius: '30px' }}>
                            {getCategoryName(service.category)}
                        </span>
                    </div>
                </Container>
            </section>

            <Container className="my-5">
                <Row>
                    {/* Main Content */}
                    <Col lg={8} className="mb-4">
                        <Card className="border-0 shadow-sm mb-4" style={{ borderRadius: '15px' }}>
                            <Card.Body className="p-4">
                                <h3 className="fw-bold mb-4" style={{ color: 'var(--primary-blue)' }}>{t('service_detail.about')}</h3>
                                <p className="lead" style={{ lineHeight: '1.8', color: 'var(--gray-700)' }}>{service.description}</p>
                            </Card.Body>
                        </Card>

                        {service.benefits && service.benefits.length > 0 && (
                            <Card className="border-0 shadow-sm mb-4" style={{ borderRadius: '15px' }}>
                                <Card.Body className="p-4">
                                    <h3 className="fw-bold mb-4" style={{ color: 'var(--primary-blue)' }}>{t('service_detail.benefits')}</h3>
                                    <ListGroup variant="flush">
                                        {service.benefits.map((benefit, index) => (
                                            <ListGroup.Item key={index} className="border-0 px-0 d-flex align-items-start">
                                                <span className="me-2 mt-1" style={{ color: 'var(--primary-teal)' }}>•</span>
                                                <span style={{ color: 'var(--gray-700)' }}>{benefit}</span>
                                            </ListGroup.Item>
                                        ))}
                                    </ListGroup>
                                </Card.Body>
                            </Card>
                        )}

                        {/* ... existing session and who_is_for cards with styling ... */}
                        {service.sessions && (
                            <Card className="border-0 shadow-sm mb-4" style={{ borderRadius: '15px' }}>
                                <Card.Body className="p-4">
                                    <h3 className="fw-bold mb-4" style={{ color: 'var(--primary-blue)' }}>{t('service_detail.session_details')}</h3>
                                    <p style={{ color: 'var(--gray-700)' }}>{service.sessions}</p>
                                </Card.Body>
                            </Card>
                        )}

                        <Card className="border-0 shadow-sm" style={{ borderRadius: '15px' }}>
                            <Card.Body className="p-4">
                                <h3 className="fw-bold mb-4" style={{ color: 'var(--primary-blue)' }}>{t('service_detail.who_is_for')}</h3>
                                <p style={{ color: 'var(--gray-700)' }}>{getWhoIsFor(service.category)}</p>
                            </Card.Body>
                        </Card>
                    </Col>

                    {/* Sidebar */}
                    <Col lg={4}>
                        <Card className="border-0 shadow sticky-top" style={{ top: '100px', borderRadius: '20px' }}>
                            <Card.Body className="p-4">
                                <div className="text-center mb-4">
                                    <h2 className="fw-bold mb-0" style={{ color: 'var(--primary-blue)' }}>
                                        {service.price} {t('service_detail.currency')}
                                    </h2>
                                    <p className="text-muted">{t('service_detail.per_session')}</p>
                                </div>

                                <ListGroup variant="flush" className="mb-4">
                                    <ListGroup.Item className="d-flex justify-content-between align-items-center border-0 px-0">
                                        <span className="text-muted">{t('service_detail.duration')}</span>
                                        <strong style={{ color: 'var(--gray-900)' }}>{service.duration} {t('service_detail.minutes')}</strong>
                                    </ListGroup.Item>
                                    <ListGroup.Item className="d-flex justify-content-between align-items-center border-0 px-0">
                                        <span className="text-muted">{t('service_detail.type')}</span>
                                        <strong style={{ color: 'var(--gray-900)' }}>{getCategoryName(service.category)}</strong>
                                    </ListGroup.Item>
                                    <ListGroup.Item className="d-flex justify-content-between align-items-center border-0 px-0">
                                        <span className="text-muted">{t('service_detail.status')}</span>
                                        <span className="badge px-3 py-2" style={{
                                            background: service.isActive ? 'var(--primary-teal)' : 'var(--gray-400)',
                                            borderRadius: '20px'
                                        }}>
                                            {service.isActive ? t('service_detail.available') : t('service_detail.unavailable')}
                                        </span>
                                    </ListGroup.Item>
                                </ListGroup>

                                <div className="d-grid gap-3">
                                    <Button
                                        onClick={handleBooking}
                                        className="border-0 py-3 fw-bold"
                                        style={{ background: 'var(--bg-gradient-primary)', borderRadius: '10px' }}
                                        disabled={!service.isActive}
                                    >
                                        {t('service_detail.book_now')}
                                    </Button>
                                    <Button
                                        as={Link}
                                        to="/contact"
                                        className="border-0 py-3 fw-bold"
                                        style={{ background: 'var(--bg-gradient-secondary)', borderRadius: '10px' }}
                                    >
                                        {t('service_detail.contact_us')}
                                    </Button>
                                </div>

                                {!isAuthenticated && (
                                    <div className="alert alert-info mt-3 mb-0 small">
                                        {t('service_detail.login_required')}
                                    </div>
                                )}
                            </Card.Body>
                        </Card>

                        {/* Help Card */}
                        {/* <Card className="border-0 bg-light mt-4">
                            <Card.Body className="p-4 text-center">
                                <h5 className="fw-bold mb-3">{t('service_detail.help.title')}</h5>
                                <p className="small mb-3">
                                    {t('service_detail.help.subtitle')}
                                </p>
                                <Button
                                    as={Link}
                                    to="/faq"
                                    variant="outline-primary"
                                    size="sm"
                                >
                                    {t('service_detail.help.chat')}
                                </Button>
                            </Card.Body>
                        </Card> */}
                    </Col>
                </Row>

                {/* Back Button */}
                <Row className="mt-4">
                    <Col>
                        <Button as={Link} to="/services" variant="link">
                            ← {t('service_detail.back_to_services')}
                        </Button>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default ServiceDetail;
