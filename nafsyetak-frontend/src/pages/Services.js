import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Badge, Spinner } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import axios from '../api/axios';
import { useTranslation } from 'react-i18next';

const BACKEND_URL = process.env.REACT_APP_API_URL?.replace('/api', '') || 'http://localhost:5000';

const Services = () => {
    const { t, i18n } = useTranslation();
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchServices();
    }, []);

    const fetchServices = async () => {
        try {
            const response = await axios.get('/services');
            setServices(response.data.services);
        } catch (error) {
            console.error('Error fetching services:', error);
            setError(t('services_page.error'));
        } finally {
            setLoading(false);
        }
    };


    // Helper to get localized category name
    const getCategoryName = (category) => {
        return t(`services_page.categories.${category}`) || category;
    };

    // Separate package service from others
    const regularServices = services.filter(s => s.category !== 'package');
    const packageService = services.find(s => s.category === 'package');

    // Helper to translate service description if available, otherwise use DB value
    // Assuming DB content is static or could be multilingual later. 
    // For now, we'll keep using DB content for name/description but static content for UI labels.
    // Ideally, services from DB should have multilingual fields. 
    // Since we can't easily change DB schema right now, will rely on DB content for dynamic data 
    // and use i18n for static UI elements.

    return (
        <div>
            {/* Page Header */}
            <section className="page-header" style={{
                background: 'var(--bg-gradient-primary)',
                padding: '5rem 0 4rem',
                marginBottom: '3rem'
            }}>
                <Container>
                    <h1 className="display-4 fw-bold text-white text-center mb-3">
                        {t('services_page.title')}
                    </h1>
                    <p className="lead text-white text-center">
                        {t('services_page.subtitle')}
                    </p>
                </Container>
            </section>

            {/* Detailed Pricing & Target Groups */}
            <section className="py-5" style={{ marginTop: '-5rem' }}>
                <Container>
                    <Card className="border-0 shadow-lg overflow-hidden" style={{ borderRadius: '20px' }}>
                        <Row className="g-0">
                            <Col lg={7} className="p-5 bg-white">
                                <h2 className="fw-bold mb-4" style={{ color: 'var(--primary-blue-light)' }}>
                                    {t('services_page.pricing.title')}
                                </h2>
                                <p className="lead mb-4 text-muted">
                                    {t('services_page.pricing.subtitle')}
                                </p>
                                <div className="d-flex flex-column gap-3">
                                    <div className="p-3 rounded bg-light d-flex justify-content-between align-items-center">
                                        <span className="fw-bold">30 {t('service_detail.minutes')}</span>
                                        <Badge bg="primary" pill className="px-3 py-2">300 {t('services_page.price_unit')}</Badge>
                                    </div>
                                    <div className="p-3 rounded bg-light d-flex justify-content-between align-items-center">
                                        <span className="fw-bold">45 {t('service_detail.minutes')}</span>
                                        <Badge bg="primary" pill className="px-3 py-2">400 {t('services_page.price_unit')}</Badge>
                                    </div>
                                    <div className="p-3 rounded bg-light d-flex justify-content-between align-items-center">
                                        <span className="fw-bold">60 {t('service_detail.minutes')}</span>
                                        <Badge bg="primary" pill className="px-3 py-2">500 {t('services_page.price_unit')}</Badge>
                                    </div>
                                    <div className="p-3 rounded bg-primary-subtle d-flex justify-content-between align-items-center">
                                        <span className="fw-bold">{t('services_page.categories.package')}</span>
                                        <Badge bg="secondary" pill className="px-3 py-2">1400 {t('services_page.price_unit')}</Badge>
                                    </div>
                                </div>
                            </Col>
                            <Col lg={5} className="p-5 text-white d-flex flex-column justify-content-center" style={{ background: 'var(--bg-gradient-secondary)' }}>
                                <h3 className="fw-bold mb-4">{t('services_page.pricing.notes_title')}</h3>
                                <div className="mb-4">
                                    <p className="mb-2"> {t('contact.info.hours')}:</p>
                                    <p className="fw-bold">{t('contact.info.hours_val')}</p>
                                </div>
                                <div>
                                    <p className="mb-2">{t('services_page.pricing.session_system_title')}:</p>
                                    <p className="small lh-lg">{t('contact.info.session_desc')}</p>
                                </div>
                            </Col>
                        </Row>
                    </Card>
                </Container>
            </section>

            <Container className="my-5">
                {loading ? (
                    <div className="text-center py-5">
                        <Spinner animation="border" variant="primary" />
                        <p className="mt-3">{t('services_page.loading')}</p>
                    </div>
                ) : error ? (
                    <div className="alert alert-danger text-center">{error}</div>
                ) : (
                    <>
                        {/* Regular Services Cards */}
                        <Row className="mb-5">
                            {regularServices.map((service, index) => (
                                <Col key={service._id} md={6} lg={4} className="mb-4">
                                    <Card
                                        className="h-100 border-0 shadow-sm position-relative overflow-hidden"
                                        style={{
                                            borderRadius: '15px',
                                            transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.transform = 'translateY(-10px)';
                                            e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.15)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.transform = 'translateY(0)';
                                            e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
                                        }}
                                    >
                                        {/* Service Image */}
                                        {service.image ? (
                                            <div style={{ height: '200px', overflow: 'hidden' }}>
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
                                                    background: 'var(--bg-gradient-calm)',
                                                    fontSize: '4rem'
                                                }}
                                            >
                                                <span className="text-muted fs-4">No Image</span>
                                            </div>
                                        )}

                                        {/* Most Popular Badge */}
                                        {index === 1 && (
                                            <div
                                                className="position-absolute top-0 end-0 px-3 py-1 text-white fw-bold"
                                                style={{
                                                    background: 'var(--bg-gradient-secondary)',
                                                    borderRadius: i18n.dir() === 'rtl' ? '15px 0 15px 0' : '0 15px 0 15px',
                                                    fontSize: '0.85rem',
                                                    left: i18n.dir() === 'rtl' ? 0 : 'auto',
                                                    right: i18n.dir() === 'rtl' ? 'auto' : 0
                                                }}
                                            >
                                                {t('services_page.most_popular')}
                                            </div>
                                        )}

                                        <Card.Body className="p-4 text-center">

                                            {/* Title */}
                                            <h4 className="fw-bold mb-3" style={{ color: 'var(--gray-900)' }}>
                                                {service.name}
                                                {/* Note: service.name comes from DB. If DB is single language, this will remain in that language. */}
                                            </h4>

                                            {/* Description */}
                                            <p className="text-muted small mb-4" style={{ minHeight: '60px' }}>
                                                {service.description.length > 100
                                                    ? service.description.substring(0, 100) + '...'
                                                    : service.description
                                                }
                                            </p>

                                            {/* Features List */}
                                            <ul className="list-unstyled text-start mb-4" style={{ fontSize: '0.9rem' }}>
                                                <li className="mb-2">
                                                    {t('services_page.features.professional')}
                                                </li>
                                                <li className="mb-2">
                                                    {t('services_page.features.duration', { duration: service.duration })}
                                                </li>
                                                <li className="mb-2">
                                                    {t('services_page.features.confidential')}
                                                </li>
                                            </ul>

                                            {/* Price */}
                                            <div className="mb-4">
                                                <h3 className="fw-bold mb-0" style={{ color: 'var(--primary-blue-light)' }}>
                                                    {service.price} {t('services_page.price_unit')}
                                                </h3>
                                                <small className="text-muted">{t('services_page.per_session')}</small>
                                            </div>

                                            {/* Book Button */}
                                            <Button
                                                as={Link}
                                                to={`/services/${service._id}/book`}
                                                className="w-100 py-2 fw-bold border-0"
                                                style={{
                                                    background: 'var(--bg-gradient-primary)',
                                                    borderRadius: '10px',
                                                    fontSize: '1rem'
                                                }}
                                                disabled={!service.isActive}
                                            >
                                                {t('services_page.book_btn')}
                                            </Button>

                                            {/* Details Link */}
                                            <Button
                                                as={Link}
                                                to={`/services/${service._id}`}
                                                variant="link"
                                                className="w-100 mt-2 text-decoration-none"
                                                style={{ color: 'var(--primary-blue-light)' }}
                                            >
                                                {t('services_page.details_btn')}
                                            </Button>
                                        </Card.Body>
                                    </Card>
                                </Col>
                            ))}
                        </Row>

                        {/* Package Service - Special Design */}
                        {packageService && (
                            <Card
                                className="border-0 shadow-lg mb-5"
                                style={{
                                    borderRadius: '20px',
                                    border: '3px dashed var(--primary-blue-light)',
                                    background: 'var(--bg-gradient-calm)'
                                }}
                            >
                                <Card.Body className="p-5">
                                    <Row className="align-items-center">
                                        <Col lg={8}>
                                            <div className="text-center text-lg-start">
                                                <div className="d-inline-block mb-3">
                                                    <Badge
                                                        bg="warning"
                                                        className="px-3 py-2 fw-bold"
                                                        style={{ fontSize: '0.9rem' }}
                                                    >
                                                        {t('services_page.package.special_offer')}
                                                    </Badge>
                                                </div>
                                                <h2 className="fw-bold mb-3" style={{ color: '#2d3748' }}>
                                                    {packageService.name}
                                                </h2>
                                                <p className="lead mb-4" style={{ color: '#4a5568' }}>
                                                    {packageService.description}
                                                </p>

                                                {/* Package Features */}
                                                <Row className="mb-4">
                                                    <Col md={6} className="mb-3">
                                                        <div className="d-flex align-items-center">
                                                            <div
                                                                className="me-3 d-flex align-items-center justify-content-center"
                                                                style={{
                                                                    width: '40px',
                                                                    height: '40px',
                                                                    background: 'var(--bg-gradient-primary)',
                                                                    borderRadius: '10px',
                                                                    color: 'white'
                                                                }}
                                                            >
                                                                ✓
                                                            </div>
                                                            <span>{t('services_page.package.features.monthly')}</span>
                                                        </div>
                                                    </Col>
                                                    <Col md={6} className="mb-3">
                                                        <div className="d-flex align-items-center">
                                                            <div
                                                                className="me-3"
                                                                style={{
                                                                    width: '12px',
                                                                    height: '12px',
                                                                    background: 'var(--primary-blue-light)',
                                                                    borderRadius: '50%'
                                                                }}
                                                            ></div>
                                                            <span>{t('services_page.package.features.discount')}</span>
                                                        </div>
                                                    </Col>
                                                    <Col md={6} className="mb-3">
                                                        <div className="d-flex align-items-center">
                                                            <div
                                                                className="me-3"
                                                                style={{
                                                                    width: '12px',
                                                                    height: '12px',
                                                                    background: 'var(--primary-blue-light)',
                                                                    borderRadius: '50%'
                                                                }}
                                                            ></div>
                                                            <span>{t('services_page.package.features.follow_up')}</span>
                                                        </div>
                                                    </Col>
                                                    <Col md={6} className="mb-3">
                                                        <div className="d-flex align-items-center">
                                                            <div
                                                                className="me-3"
                                                                style={{
                                                                    width: '12px',
                                                                    height: '12px',
                                                                    background: 'var(--primary-blue-light)',
                                                                    borderRadius: '50%'
                                                                }}
                                                            ></div>
                                                            <span>{t('services_page.package.features.support')}</span>
                                                        </div>
                                                    </Col>
                                                </Row>

                                                {/* Contact Buttons */}
                                                <div className="d-flex gap-3 flex-wrap justify-content-center justify-content-lg-start mb-3">
                                                    <Button
                                                        as={Link}
                                                        to="/contact"
                                                        className="px-4 py-2 border-0"
                                                        style={{
                                                            background: 'var(--bg-gradient-secondary)',
                                                            borderRadius: '10px',
                                                            color: 'white'
                                                        }}
                                                    >
                                                        {t('services_page.package.contact_btn')}
                                                    </Button>
                                                    <Button
                                                        as={Link}
                                                        to={`/services/${packageService._id}`}
                                                        variant="outline-primary"
                                                        className="px-4 py-2"
                                                        style={{ borderRadius: '10px' }}
                                                    >
                                                        {t('services_page.package.details_btn')}
                                                    </Button>
                                                </div>
                                            </div>
                                        </Col>

                                        <Col lg={4} className="text-center">
                                            <div
                                                className="p-4 mb-3"
                                                style={{
                                                    background: 'white',
                                                    borderRadius: '15px',
                                                    boxShadow: '0 5px 20px rgba(0,0,0,0.1)'
                                                }}
                                            >
                                                <h2 className="fw-bold mb-2" style={{
                                                    fontSize: '3rem',
                                                    background: 'var(--bg-gradient-primary)',
                                                    WebkitBackgroundClip: 'text',
                                                    WebkitTextFillColor: 'transparent'
                                                }}>
                                                    {packageService.price}
                                                </h2>
                                                <p className="text-muted mb-0">{t('services_page.per_month')}</p>
                                            </div>

                                            <Button
                                                as={Link}
                                                to={`/services/${packageService._id}/book`}
                                                className="w-100 py-3 fw-bold border-0"
                                                size="lg"
                                                style={{
                                                    background: 'var(--bg-gradient-secondary)',
                                                    borderRadius: '15px',
                                                    fontSize: '1.2rem',
                                                    boxShadow: '0 5px 20px rgba(245, 87, 108, 0.3)'
                                                }}
                                                disabled={!packageService.isActive}
                                            >
                                                {t('services_page.package.subscribe_btn')}
                                            </Button>
                                        </Col>
                                    </Row>
                                </Card.Body>
                            </Card>
                        )}

                        {/* CTA Section */}
                        <div className="text-center p-5 rounded" style={{ background: 'var(--gray-50)' }}>
                            <h3 className="fw-bold mb-3">{t('services_page.cta.title')}</h3>
                            <p className="mb-4 text-muted">
                                {t('services_page.cta.text')}
                            </p>
                            <div className="d-flex gap-3 justify-content-center flex-wrap">
                                <Button
                                    as={Link}
                                    to="/contact"
                                    size="lg"
                                    className="px-5 border-0"
                                    style={{
                                        background: 'var(--bg-gradient-primary)',
                                        borderRadius: '10px'
                                    }}
                                >
                                    {t('services_page.cta.contact_btn')}
                                </Button>
                                <Button
                                    as={Link}
                                    to="/faq"
                                    variant="outline-primary"
                                    size="lg"
                                    className="px-5"
                                    style={{ borderRadius: '10px' }}
                                >
                                    {t('services_page.cta.faq_btn')}
                                </Button>
                            </div>
                        </div>
                    </>
                )}
            </Container>
        </div>
    );
};

export default Services;
