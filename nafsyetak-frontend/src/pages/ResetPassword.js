import React, { useState } from 'react';
import { Alert, Button, Card, Col, Container, Form, Row } from 'react-bootstrap';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from '../api/axios';

const ResetPassword = () => {
    const { t } = useTranslation();
    const { token } = useParams();
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError('');

        if (password !== confirmPassword) {
            setError(t('password_recovery.passwords_mismatch'));
            return;
        }

        setLoading(true);
        try {
            await axios.patch(`/auth/reset-password/${token}`, { password, confirmPassword });
            setSuccess(true);
        } catch (requestError) {
            setError(requestError.response?.data?.message || t('password_recovery.reset_error'));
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
                                    <h2 className="fw-bold">{t('password_recovery.reset_title')}</h2>
                                    <p className="text-muted">{t('password_recovery.reset_subtitle')}</p>
                                </div>

                                {success ? (
                                    <>
                                        <Alert variant="success">{t('password_recovery.reset_success')}</Alert>
                                        <Button as={Link} to="/login" variant="primary" className="w-100">
                                            {t('password_recovery.sign_in')}
                                        </Button>
                                    </>
                                ) : (
                                    <Form onSubmit={handleSubmit}>
                                        {error && <Alert variant="danger">{error}</Alert>}

                                        <Form.Group className="mb-3">
                                            <Form.Label>{t('password_recovery.new_password')}</Form.Label>
                                            <Form.Control
                                                type="password"
                                                value={password}
                                                onChange={(event) => setPassword(event.target.value)}
                                                minLength={8}
                                                autoComplete="new-password"
                                                required
                                                disabled={loading}
                                            />
                                        </Form.Group>

                                        <Form.Group className="mb-4">
                                            <Form.Label>{t('password_recovery.confirm_password')}</Form.Label>
                                            <Form.Control
                                                type="password"
                                                value={confirmPassword}
                                                onChange={(event) => setConfirmPassword(event.target.value)}
                                                minLength={8}
                                                autoComplete="new-password"
                                                required
                                                disabled={loading}
                                            />
                                        </Form.Group>

                                        <Button type="submit" variant="primary" className="w-100 py-2" disabled={loading}>
                                            {loading ? t('password_recovery.resetting') : t('password_recovery.reset_button')}
                                        </Button>
                                    </Form>
                                )}
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default ResetPassword;
