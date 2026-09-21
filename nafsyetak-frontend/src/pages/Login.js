import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';

const Login = () => {
    const { t } = useTranslation();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const { login, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    // Redirect if already logged in
    React.useEffect(() => {
        if (isAuthenticated) {
            navigate('/');
        }
    }, [isAuthenticated, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const result = await login(email, password);

        if (result.success) {
            toast.success(t('login.success'));
            navigate('/');
        } else {
            setError(result.message);
            toast.error(result.message);
        }

        setLoading(false);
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
                                        <img
                                            src="/logo-dark.png"
                                            alt="Nafsyetak Logo"
                                            height="60"
                                            className="mb-3"
                                        />
                                    </Link>
                                    <h2 className="fw-bold">{t('login.title')}</h2>
                                    <p className="text-center text-muted mb-0">{t('login.subtitle')}</p>
                                </div>

                                {error && <Alert variant="danger">{error}</Alert>}

                                <Form onSubmit={handleSubmit}>
                                    <Form.Group className="mb-3">
                                        <Form.Label>{t('login.email_label')}</Form.Label>
                                        <Form.Control
                                            type="email"
                                            placeholder={t('login.email_placeholder')}
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            required
                                            disabled={loading}
                                        />
                                    </Form.Group>

                                    <Form.Group className="mb-3">
                                        <Form.Label>{t('login.password_label')}</Form.Label>
                                        <Form.Control
                                            type="password"
                                            placeholder={t('login.password_placeholder')}
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                            disabled={loading}
                                        />
                                    </Form.Group>

                                    <Button
                                        type="submit"
                                        variant="primary"
                                        className="w-100 py-2"
                                        disabled={loading}
                                        style={{
                                            background: 'var(--bg-gradient-primary)',
                                            border: 'none',
                                            borderRadius: '8px',
                                            fontWeight: '500'
                                        }}
                                    >
                                        {loading ? t('login.submitting') : t('login.submit')}
                                    </Button>
                                </Form>

                                <hr className="my-4" />

                                <p className="text-center text-muted mb-0">
                                    {t('login.no_account')}{' '}
                                    <Button 
                                        as={Link} 
                                        to="/signup" 
                                        variant="primary" 
                                        className="text-decoration-none fw-bold"
                                        style={{
                                            background: 'var(--bg-gradient-primary)',
                                            border: 'none',
                                            borderRadius: '8px',
                                            padding: '6px 12px',
                                            fontSize: '0.9rem',
                                            fontWeight: '500'
                                        }}
                                    >
                                        {t('login.signup_link')}
                                    </Button>
                                </p>

                                <div className="mt-4 p-3 bg-light rounded">
                                    <p className="text-muted small mb-2"><strong>{t('login.demo')}</strong></p>
                                    <p className="text-muted small mb-1" dir="ltr">Admin: admin@nafsyetak.com / ChangeThisPassword123!</p>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default Login;
