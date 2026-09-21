import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import axios from '../api/axios';
import { useAuth } from '../hooks/useAuth';

const BACKEND_URL = process.env.REACT_APP_API_URL?.replace('/api', '') || 'http://localhost:5000';

const Home = () => {
    const { t } = useTranslation();
    const [services, setServices] = useState([]);
    const [settings, setSettings] = useState(null);
    const [loading, setLoading] = useState(true);
    const { isAuthenticated } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        fetchServices();
        fetchSettings();
    }, []);

    const fetchSettings = async () => {
        try {
            const response = await axios.get('/clinic');
            setSettings(response.data.settings);
        } catch (error) {
            console.error('Error fetching settings:', error);
        }
    };

    const fetchServices = async () => {
        try {
            const response = await axios.get('/services');
            setServices(response.data.services.slice(0, 4)); // Get first 4 services
        } catch (error) {
            console.error('Error fetching services:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <section className="hero-section" style={{ background: 'var(--gray-50)', padding: '6rem 0', overflow: 'hidden' }}>
                <Container>
                    <Row className="align-items-center">
                        <Col lg={6} className="mb-5 mb-lg-0 order-2 order-lg-1 d-flex justify-content-center">
                            <div className="position-relative d-inline-block">
                                <div style={{
                                    position: 'absolute',
                                    top: '-5%',
                                    right: '-5%',
                                    width: '100%',
                                    height: '100%',
                                    background: 'var(--gray-200)',
                                    borderRadius: '50%',
                                    zIndex: 0
                                }}></div>
                                <img
                                    src={settings?.doctorImage ? `${BACKEND_URL}${settings.doctorImage}` : "/dr-photo.jpg"}
                                    alt="Doctor"
                                    className="img-fluid rounded-circle position-relative shadow"
                                    style={{ zIndex: 1, width: '400px', height: '400px', objectFit: 'cover', border: '8px solid white' }}
                                />
                            </div>
                        </Col>
                        <Col lg={6} className="order-1 order-lg-2 text-center text-lg-start pe-lg-5">
                            <h1 className="display-4 fw-bold mb-4 fade-in" style={{ color: 'var(--gray-900)' }}>
                                {t('home.hero.title')}
                            </h1>
                            <p className="lead mb-5 slide-in-right" style={{ color: 'var(--gray-700)', lineHeight: '1.8' }}>
                                {t('home.hero.description')}
                            </p>
                            <Link
                                to="/services"
                                className="fade-in shadow-sm py-3 px-5 fw-bold"
                                style={{
                                    background: 'var(--bg-gradient-primary)',
                                    borderRadius: '30px',
                                    fontSize: '1.1rem',
                                    display: 'inline-block',
                                    textDecoration: 'none',
                                    color: 'white',
                                    cursor: 'pointer',
                                    position: 'relative',
                                    zIndex: 10,
                                    border: 'none',
                                    transition: 'transform 0.2s'
                                }}
                            >
                                {t('home.hero.book_btn')}
                            </Link>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* Services Section */}
            <section className="my-section bg-white">
                <Container>
                    <h2 className="section-title">{t('home.services.title')}</h2>
                    <p className="section-subtitle">
                        {t('home.services.subtitle')}
                    </p>

                    {loading ? (
                        <div className="text-center py-5">
                            <div className="spinner-border" role="status">
                                <span className="visually-hidden">Loading...</span>
                            </div>
                        </div>
                    ) : (
                        <Row>
                            {services.map((service) => (
                                <Col key={service._id} md={6} lg={3} className="mb-4">
                                    <Card className="service-card h-100 border-0">
                                        <Card.Body className="text-center p-0">
                                            {service.image ? (
                                                <div style={{ height: '200px', overflow: 'hidden', borderTopLeftRadius: 'var(--bs-card-inner-border-radius)', borderTopRightRadius: 'var(--bs-card-inner-border-radius)' }}>
                                                    <img
                                                        src={`${BACKEND_URL}${service.image}`}
                                                        alt={service.name}
                                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                                    />
                                                </div>
                                            ) : (
                                                <div
                                                    className="d-flex align-items-center justify-content-center"
                                                    style={{
                                                        height: '200px',
                                                        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
                                                        borderTopLeftRadius: 'var(--bs-card-inner-border-radius)', borderTopRightRadius: 'var(--bs-card-inner-border-radius)'
                                                    }}
                                                >
                                                    <span className="text-muted">No Image</span>
                                                </div>
                                            )}
                                            <div className="p-3">
                                                <Card.Title className="fw-bold mb-3 mt-2">{service.name}</Card.Title>
                                                <Card.Text className="text-muted">
                                                    {service.description.substring(0, 100)}...
                                                </Card.Text>
                                                <Button
                                                    as={Link}
                                                    to={`/services/${service._id}`}
                                                    className="mt-3 border-0 w-100"
                                                    style={{
                                                        background: 'var(--bg-gradient-primary)',
                                                        borderRadius: '10px'
                                                    }}
                                                >
                                                    {t('home.services.view_details')}
                                                </Button>
                                            </div>
                                        </Card.Body>
                                    </Card>
                                </Col>
                            ))}
                        </Row>
                    )}

                    <div className="text-center mt-4">
                        <Button
                            as={Link}
                            to="/services"
                            className="border-0 px-5 py-2"
                            style={{
                                background: 'var(--bg-gradient-secondary)',
                                borderRadius: '10px',
                                fontSize: '1.1rem'
                            }}
                        >
                            {t('home.services.view_all')}
                        </Button>
                    </div>
                </Container>
            </section>

            {/* About Section */}
            <section className="my-section" style={{ background: 'var(--bg-gradient-calm)' }}>
                <Container>
                    <Row className="align-items-center">
                        <Col md={6} className="mb-4 mb-md-0">
                            <h2 className="fw-bold mb-4">{t('home.about.title')}</h2>
                            <p className="lead mb-4">
                                {t('home.about.description1')}
                            </p>
                            <p className="mb-4">
                                {t('home.about.description2')}
                            </p>
                            <div className="p-3 mb-4 rounded border-start border-4 border-primary bg-light">
                                <h5 className="fw-bold mb-2">عن الطبيبة:</h5>
                                <p className="mb-0 text-muted">{t('home.about.doctor_brief')}</p>
                            </div>
                            <Button
                                as={Link}
                                to="/about"
                                className="mt-3 border-0 px-4"
                                style={{
                                    background: 'var(--bg-gradient-primary)',
                                    borderRadius: '10px'
                                }}
                            >
                                {t('home.about.learn_more')}
                            </Button>
                        </Col>
                        <Col md={6}>
                            <div className="p-5 bg-white rounded shadow-lg text-center">
                                <h3 className="fw-bold mb-4">{t('home.about.why_choose_us')}</h3>
                                <ul className="list-unstyled text-start">
                                    <li className="mb-3">{t('home.about.features.licensed')}</li>
                                    <li className="mb-3">{t('home.about.features.confidential')}</li>
                                    <li className="mb-3">{t('home.about.features.evidence_based')}</li>
                                    <li className="mb-3">{t('home.about.features.flexible')}</li>
                                    <li className="mb-3">{t('home.about.features.ai_powered')}</li>
                                </ul>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* CTA Section */}
            <section className="my-section bg-white">
                <Container>
                    <Row>
                        <Col md={6} className="mb-6">
                            <Card className="text-center h-100 border-0 shadow">
                                <Card.Body className="p-4">
                                    <Card.Title className="fw-bold">{t('home.cta.book.title')}</Card.Title>
                                    <Card.Text>{t('home.cta.book.text')}</Card.Text>
                                    <Button
                                        as={Link}
                                        to="/book"
                                        className="border-0 px-4"
                                        style={{
                                            background: 'var(--bg-gradient-primary)',
                                            borderRadius: '10px'
                                        }}
                                    >
                                        {t('home.cta.book.btn')}
                                    </Button>
                                </Card.Body>
                            </Card>
                        </Col>

                        {/* <Col md={4} className="mb-4">
                            <Card className="text-center h-100 border-0 shadow">
                                <Card.Body className="p-4">
                                    <Card.Title className="fw-bold">{t('home.cta.ai.title')}</Card.Title>
                                    <Card.Text>{t('home.cta.ai.text')}</Card.Text>
                                    <Button as={Link} to="/faq" variant="primary">{t('home.cta.ai.btn')}</Button>
                                </Card.Body>
                            </Card>
                        </Col> */}

                        <Col md={6} className="mb-6">
                            <Card className="text-center h-100 border-0 shadow">
                                <Card.Body className="p-4">
                                    <Card.Title className="fw-bold">{t('home.cta.contact.title')}</Card.Title>
                                    <Card.Text>{t('home.cta.contact.text')}</Card.Text>
                                    <Button
                                        as={Link}
                                        to="/contact"
                                        className="border-0 px-4"
                                        style={{
                                            background: 'var(--bg-gradient-secondary)',
                                            borderRadius: '10px'
                                        }}
                                    >
                                        {t('home.cta.contact.btn')}
                                    </Button>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Container>
            </section>
        </div>
    );
};

export default Home;
