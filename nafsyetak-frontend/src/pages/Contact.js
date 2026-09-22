import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import axios from '../api/axios';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import { siteContact } from '../config/site';

const Contact = () => {
    const { t } = useTranslation();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            await axios.post('/contact', formData);
            toast.success('Your message has been sent successfully!');
            setSubmitted(true);
            setFormData({
                name: '',
                email: '',
                phone: '',
                subject: '',
                message: ''
            });
        } catch (error) {
            console.error('Contact form error:', error);
            toast.error(error.response?.data?.message || 'Failed to send message. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            {/* Header */}
            <section className="page-header" style={{
                background: 'var(--bg-gradient-primary)',
                padding: '5rem 0 4rem'
            }}>
                <Container>
                    <h1 className="display-4 fw-bold text-white text-center mb-3">
                        {t('contact.title')}
                    </h1>
                    <p className="lead text-white text-center">
                        {t('contact.subtitle')}
                    </p>
                </Container>
            </section>

            <section className="py-5">
                <Container>
                    <Row>
                        {/* Contact Form */}
                        <Col lg={7} className="mb-5 mb-lg-0">
                            <Card className="border-0 shadow-sm h-100">
                                <Card.Body className="p-4 p-md-5">
                                    <h3 className="fw-bold mb-4">{t('contact.form.title')}</h3>

                                    {submitted ? (
                                        <Alert variant="success" className="text-center py-5">
                                            <h4 className="alert-heading">{t('contact.form.success')}</h4>
                                            <p>{t('contact.form.success_msg')}</p>
                                        </Alert>
                                    ) : (
                                        <Form onSubmit={handleSubmit}>
                                            <Row>
                                                <Col md={6} className="mb-3">
                                                    <Form.Group>
                                                        <Form.Label>{t('contact.form.name')}</Form.Label>
                                                        <Form.Control
                                                            type="text"
                                                            name="name"
                                                            value={formData.name}
                                                            onChange={handleChange}
                                                            placeholder={t('contact.form.placeholders.name')}
                                                            required
                                                        />
                                                    </Form.Group>
                                                </Col>
                                                <Col md={6} className="mb-3">
                                                    <Form.Group>
                                                        <Form.Label>{t('contact.form.email')}</Form.Label>
                                                        <Form.Control
                                                            type="email"
                                                            name="email"
                                                            value={formData.email}
                                                            onChange={handleChange}
                                                            placeholder={t('contact.form.placeholders.email')}
                                                            required
                                                        />
                                                    </Form.Group>
                                                </Col>
                                            </Row>

                                            <Row>
                                                <Col md={6} className="mb-3">
                                                    <Form.Group>
                                                        <Form.Label>{t('contact.form.phone')}</Form.Label>
                                                        <Form.Control
                                                            type="tel"
                                                            name="phone"
                                                            value={formData.phone}
                                                            onChange={handleChange}
                                                            placeholder={t('contact.form.placeholders.phone')}
                                                        />
                                                    </Form.Group>
                                                </Col>
                                                <Col md={6} className="mb-3">
                                                    <Form.Group>
                                                        <Form.Label>{t('contact.form.subject')}</Form.Label>
                                                        <Form.Select
                                                            name="subject"
                                                            value={formData.subject}
                                                            onChange={handleChange}
                                                            required
                                                        >
                                                            <option value="">{t('contact.form.placeholders.select')}</option>
                                                            <option value="General Inquiry">{t('contact.form.subjects.general')}</option>
                                                            <option value="Booking Issue">{t('contact.form.subjects.booking')}</option>
                                                            <option value="Services Inquiry">{t('contact.form.subjects.services')}</option>
                                                            <option value="Complaint">{t('contact.form.subjects.complaint')}</option>
                                                            <option value="Suggestion">{t('contact.form.subjects.suggestion')}</option>
                                                            <option value="Other">{t('contact.form.subjects.other')}</option>
                                                        </Form.Select>
                                                    </Form.Group>
                                                </Col>
                                            </Row>

                                            <Form.Group className="mb-4">
                                                <Form.Label>{t('contact.form.message')}</Form.Label>
                                                <Form.Control
                                                    as="textarea"
                                                    rows={5}
                                                    name="message"
                                                    value={formData.message}
                                                    onChange={handleChange}
                                                    placeholder={t('contact.form.placeholders.message')}
                                                    required
                                                />
                                            </Form.Group>

                                            <div className="d-grid">
                                                <Button
                                                    type="submit"
                                                    className="py-3 border-0 fw-bold"
                                                    style={{ background: 'var(--bg-gradient-primary)', borderRadius: '10px' }}
                                                    disabled={loading}
                                                >
                                                    {loading ? t('contact.form.sending') : t('contact.form.send')}
                                                </Button>
                                            </div>
                                        </Form>
                                    )}
                                </Card.Body>
                            </Card>
                        </Col>

                        {/* Contact Info Sidebar */}
                        <Col lg={5}>
                            <div className="d-flex flex-column gap-4 h-100">
                                {/* FAQ Teaser */}
                                {/* <Card className="border-0 shadow-sm bg-primary text-white">
                                    <Card.Body className="p-4 text-center">
                                        <h4 className="fw-bold mb-2">{t('contact.faq.title')}</h4>
                                        <p className="mb-3 text-white-50">{t('contact.faq.text')}</p>
                                        <Button as={Link} to="/faq" variant="light" className="w-100 fw-bold text-primary">
                                            {t('contact.faq.btn')}
                                        </Button>
                                    </Card.Body>
                                </Card> */}

                                {/* Contact Info */}
                                <Card className="border-0 shadow-sm flex-grow-1">
                                    <Card.Body className="p-4">
                                        <h4 className="fw-bold mb-4 border-bottom pb-2">{t('contact.info.title')}</h4>

                                        <div className="d-flex align-items-start mb-4">
                                            <div className="bg-light p-3 rounded-circle me-3 text-primary d-none">
                                            </div>
                                            <div>
                                                <h6 className="fw-bold mb-1">{t('contact.info.address')}</h6>
                                                <p className="text-muted mb-0">
                                                    {t('contact.info.address_val')}
                                                </p>
                                            </div>
                                        </div>

                                        {(siteContact.email || siteContact.supportEmail) && <div className="d-flex align-items-start mb-4">
                                            <div className="bg-light p-3 rounded-circle me-3 text-primary d-none">
                                            </div>
                                            <div>
                                                <h6 className="fw-bold mb-1">{t('contact.info.email')}</h6>
                                                <p className="text-muted mb-0">
                                                    {siteContact.email}
                                                    {siteContact.email && siteContact.supportEmail && <br />}
                                                    {siteContact.supportEmail}
                                                </p>
                                            </div>
                                        </div>}

                                        {siteContact.phone && <div className="d-flex align-items-start mb-4">
                                            <div className="bg-light p-3 rounded-circle me-3 text-primary d-none">
                                            </div>
                                            <div>
                                                <h6 className="fw-bold mb-1">{t('contact.info.phone')}</h6>
                                                <p className="text-muted mb-0">
                                                    {siteContact.phone}
                                                </p>
                                            </div>
                                        </div>}

                                        <div className="d-flex align-items-start">
                                            <div className="bg-light p-3 rounded-circle me-3 text-primary d-none">
                                            </div>
                                            <div>
                                                <h6 className="fw-bold mb-1">{t('contact.info.hours')}</h6>
                                                <p className="text-muted mb-0">
                                                    {t('contact.info.hours_val')}
                                                    <br />
                                                    {t('contact.info.hours_closed')}
                                                </p>
                                            </div>
                                        </div>
                                    </Card.Body>
                                </Card>

                                {/* Quick Links */}
                                <Card className="border-0 shadow-sm">
                                    <Card.Body className="p-4">
                                        <h5 className="fw-bold mb-3">{t('contact.quick_links.title')}</h5>
                                        <div className="d-flex gap-2 flex-wrap">
                                            <Button as={Link} to="/book" className="border-0 py-2 px-3 fw-bold" style={{ background: 'var(--bg-gradient-primary)', borderRadius: '10px' }}>
                                                {t('contact.quick_links.book')}
                                            </Button>
                                            <Button as={Link} to="/services" className="border-0 py-2 px-3 fw-bold text-white" style={{ background: 'var(--bg-gradient-secondary)', borderRadius: '10px' }}>
                                                {t('contact.quick_links.services')}
                                            </Button>
                                            <Button as={Link} to="/about" className="border-0 py-2 px-3 fw-bold text-white" style={{ background: 'var(--bg-gradient-secondary)', borderRadius: '10px' }}>
                                                {t('contact.quick_links.about')}
                                            </Button>
                                            <Button as={Link} to="/faq" className="border-0 py-2 px-3 fw-bold text-white" style={{ background: 'var(--bg-gradient-secondary)', borderRadius: '10px' }}>
                                                {t('contact.quick_links.faq')}
                                            </Button>
                                        </div>
                                    </Card.Body>
                                </Card>

                                {/* Emergency Notice */}
                                <div className="p-3 bg-danger bg-opacity-10 border border-danger rounded text-danger text-center">
                                    <strong>{t('contact.emergency.title')}</strong>
                                    <br />
                                    {t('contact.emergency.text')}
                                </div>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>
        </div>
    );
};

export default Contact;
