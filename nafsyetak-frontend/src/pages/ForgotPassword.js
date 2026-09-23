import React, { useState } from 'react';
import { Alert, Button, Card, Col, Container, Form, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from '../api/axios';

const ForgotPassword = () => {
    const { t } = useTranslation();
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (event) => {
        event.preventDefault();
        setLoading(true);
        setMessage('');
        setError('');

        try {
            const response = await axios.post('/auth/forgot-password', { email });
            setMessage(response.data.message || t('password_recovery.request_success'));
        } catch (requestError) {
            setError(requestError.response?.data?.message || t('password_recovery.request_error'));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="my-section bg-gradient-calm min-vh-100 d-flex align-items-center">
            <Container>
                <Row className="justify-content-center">
                    <Col md={6} lg={5}>
                        <Card className="shadow-lg border-0">
                            <Card.Body className="p-5">
                                <div className="text-center mb-4">
                                    <Link to="/">
                                        <img src="/logo-dark.png" alt="Nafsyetak Logo" height="60" className="mb-3" />
                                    </Link>
                                    <h2 className="fw-bold">{t('password_recovery.forgot_title')}</h2>
                                    <p className="text-muted">{t('password_recovery.forgot_subtitle')}</p>
                                </div>

                                {message && <Alert variant="success">{message}</Alert>}
                                {error && <Alert variant="danger">{error}</Alert>}

                                <Form onSubmit={handleSubmit}>
                                    <Form.Group className="mb-4">
                                        <Form.Label>{t('password_recovery.email_label')}</Form.Label>
                                        <Form.Control
                                            type="email"
                                            value={email}
                                            onChange={(event) => setEmail(event.target.value)}
                                            placeholder={t('password_recovery.email_placeholder')}
                                            autoComplete="email"
                                            required
                                            disabled={loading}
                                        />
                                    </Form.Group>

                                    <Button type="submit" variant="primary" className="w-100 py-2" disabled={loading}>
                                        {loading ? t('password_recovery.sending') : t('password_recovery.send_link')}
                                    </Button>
                                </Form>

                                <p className="text-center mt-4 mb-0">
                                    <Link to="/login" className="text-decoration-none">
                                        {t('password_recovery.back_to_login')}
                                    </Link>
                                </p>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default ForgotPassword;
