import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';

const Signup = () => {
    const { t } = useTranslation();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        phone: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const { signup, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    // Redirect if already logged in
    React.useEffect(() => {
        if (isAuthenticated) {
            navigate('/');
        }
    }, [isAuthenticated, navigate]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        // Validation
        if (formData.password !== formData.confirmPassword) {
            const msg = t('signup.errors.password_match');
            setError(msg);
            toast.error(msg);
            return;
        }

        if (formData.password.length < 6) {
            const msg = t('signup.errors.password_length');
            setError(msg);
            toast.error(msg);
            return;
        }

        setLoading(true);

        const result = await signup(
            formData.name,
            formData.email,
            formData.password,
            formData.phone
        );

        if (result.success) {
            toast.success(t('signup.success'));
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
                    <Col md={7} lg={6}>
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
                                    <h2 className="fw-bold">{t('signup.title')}</h2>
                                    <p className="text-center text-muted mb-0">{t('signup.subtitle')}</p>
                                </div>

                                {error && <Alert variant="danger">{error}</Alert>}

                                <Form onSubmit={handleSubmit}>
                                    <Form.Group className="mb-3">
                                        <Form.Label>{t('signup.name_label')}</Form.Label>
                                        <Form.Control
                                            type="text"
                                            name="name"
                                            placeholder={t('signup.name_placeholder')}
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            disabled={loading}
                                        />
                                    </Form.Group>

                                    <Form.Group className="mb-3">
                                        <Form.Label>{t('signup.email_label')}</Form.Label>
                                        <Form.Control
                                            type="email"
                                            name="email"
                                            placeholder={t('signup.email_placeholder')}
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            disabled={loading}
                                        />
                                    </Form.Group>

                                    <Row>
                                        <Col md={6}>
                                            <Form.Group className="mb-3">
                                                <Form.Label>{t('signup.password_label')}</Form.Label>
                                                <Form.Control
                                                    type="password"
                                                    name="password"
                                                    placeholder={t('signup.password_placeholder')}
                                                    value={formData.password}
                                                    onChange={handleChange}
                                                    required
                                                    disabled={loading}
                                                />
                                            </Form.Group>
                                        </Col>
                                        <Col md={6}>
                                            <Form.Group className="mb-3">
                                                <Form.Label>{t('signup.confirm_password_label')}</Form.Label>
                                                <Form.Control
                                                    type="password"
                                                    name="confirmPassword"
                                                    placeholder={t('signup.confirm_password_placeholder')}
                                                    value={formData.confirmPassword}
                                                    onChange={handleChange}
                                                    required
                                                    disabled={loading}
                                                />
                                            </Form.Group>
                                        </Col>
                                    </Row>

                                    <Form.Group className="mb-4">
                                        <Form.Label>{t('signup.phone_label')}</Form.Label>
                                        <Form.Control
                                            type="tel"
                                            name="phone"
                                            placeholder={t('signup.phone_placeholder')}
                                            value={formData.phone}
                                            onChange={handleChange}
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
                                        {loading ? t('signup.submitting') : t('signup.submit')}
                                    </Button>
                                </Form>

                                <hr className="my-4" />

                                <p className="text-center text-muted mb-0">
                                    {t('signup.has_account')}{' '}
                                    {/* <Link to="/login" className="text-decoration-none fw-bold">
                                        {t('login_link') || t('login.submit')}
                                    </Link> */}
                                    {/* correction: t('login_link') is in signup namespace in ar, but I used `login_link` key. 
                                        Let's check code below. */}
                                    {/* <Link to="/login" className="text-decoration-none fw-bold">
                                        {t('signup.login_link')}
                                    </Link> */}
                                     <Button 
                                                                        as={Link} 
                                                                        to="/login" 
                                                                        variant="primary" 
                                                                        size="sm" 
                                                                        className="ms-2"
                                                                        style={{ 
                                                                            background: 'var(--bg-gradient-primary)',
                                                                            border: 'none',
                                                                            borderRadius: '8px',
                                                                            padding: '8px 16px',
                                                                            fontWeight: '500'
                                                                        }}
                                                                    >
                                                                        {t('navbar.login')}
                                                                    </Button>
                                </p>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default Signup;
