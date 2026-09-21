import React from 'react';
import { Container, Navbar as BSNavbar, Nav, Button, NavDropdown } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useTranslation } from 'react-i18next';

const Navbar = () => {
    const { t, i18n } = useTranslation();
    const { user, isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();

    const changeLanguage = (lng) => {
        i18n.changeLanguage(lng);
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <BSNavbar bg="white" expand="lg" className="shadow-sm sticky-top">
            <Container>
                <BSNavbar.Brand as={Link} to="/" className="fw-bold fs-4">
                    <img
                        src="/logo-dark.png"
                        alt="Nafsyetak Logo"
                        height="45"
                        className="d-inline-block align-top"
                    />
                </BSNavbar.Brand>
                <BSNavbar.Toggle aria-controls="basic-navbar-nav" />
                <BSNavbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto align-items-center">
                        <Nav.Link as={Link} to="/">{t('navbar.home')}</Nav.Link>
                        <Nav.Link as={Link} to="/services">{t('navbar.services')}</Nav.Link>
                        <Nav.Link as={Link} to="/about">{t('navbar.about')}</Nav.Link>
                        <Nav.Link as={Link} to="/blog">{t('navbar.blog')}</Nav.Link>
                        <Nav.Link as={Link} to="/faq">FAQ</Nav.Link>
                        <Nav.Link as={Link} to="/contact">{t('navbar.contact')}</Nav.Link>

                        <NavDropdown title={i18n.language === 'ar' ? 'العربية' : 'English'} id="basic-nav-dropdown">
                            <NavDropdown.Item onClick={() => changeLanguage('en')}>English</NavDropdown.Item>
                            <NavDropdown.Item onClick={() => changeLanguage('ar')}>العربية</NavDropdown.Item>
                        </NavDropdown>

                        {isAuthenticated ? (
                            <>
                                <Nav.Link as={Link} to="/profile">{user?.name || t('navbar.profile')}</Nav.Link>
                                {user?.role === 'admin' && (
                                    <Nav.Link as={Link} to="/admin">{t('navbar.dashboard')}</Nav.Link>
                                )}
                                <Button variant="outline-danger" size="sm" onClick={handleLogout} className="ms-2 ">
                                    {t('navbar.logout')}
                                </Button>
                            </>
                        ) : (
                            <>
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
                                <Button 
                                    as={Link} 
                                    to="/signup" 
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
                                    {t('navbar.register')}
                                </Button>
                            </>
                        )}
                    </Nav>
                </BSNavbar.Collapse>
            </Container>
        </BSNavbar>
    );
};

export default Navbar;
