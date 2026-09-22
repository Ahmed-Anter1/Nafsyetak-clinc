import React from 'react';
import { useTranslation } from 'react-i18next';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { siteContact, socialLinks } from '../config/site';

const Footer = () => {
    const { t } = useTranslation();
    return (
        <footer className="py-5 mt-auto" style={{ background: 'var(--primary-blue)', color: 'white' }}>
            <Container>
                <Row>
                    <Col md={4} className="mb-4">
                        <Link to="/">
                            <img
                                src="/logo-light.png"
                                alt="Nafsyetak Logo"
                                height="40"
                                className="mb-3"
                            />
                        </Link>
                        <p className="text-white-50">
                            {t('footer.description')}
                        </p>
                    </Col>

                    <Col md={2} className="mb-4">
                        <h6 className="fw-bold mb-3">{t('footer.quick_links')}</h6>
                        <ul className="list-unstyled">
                            <li className="mb-2"><Link to="/services" className="text-white-50 text-decoration-none">{t('footer.services')}</Link></li>
                            <li className="mb-2"><Link to="/about" className="text-white-50 text-decoration-none">{t('footer.about')}</Link></li>
                            <li className="mb-2"><Link to="/blog" className="text-white-50 text-decoration-none">{t('footer.blog')}</Link></li>
                            <li className="mb-2"><Link to="/faq" className="text-white-50 text-decoration-none">{t('footer.faq')}</Link></li>
                        </ul>
                    </Col>

                    <Col md={3} className="mb-4">
                        <h6 className="fw-bold mb-3">{t('footer.contact')}</h6>
                        <ul className="list-unstyled text-white-50">
                            {siteContact.email && <li className="mb-2">{siteContact.email}</li>}
                            {siteContact.phone && <li className="mb-2">{siteContact.phone}</li>}
                            <li className="mb-2">{t('contact.info.address_val')}</li>
                        </ul>
                    </Col>

                    {socialLinks.length > 0 && (
                        <Col md={3} className="mb-4">
                            <h6 className="fw-bold mb-3">{t('footer.follow_us')}</h6>
                            <div className="d-flex gap-3 flex-wrap">
                                {socialLinks.map(([label, url]) => (
                                    <a key={label} href={url} className="text-white-50 text-decoration-none" target="_blank" rel="noreferrer">
                                        {label}
                                    </a>
                                ))}
                            </div>
                        </Col>
                    )}
                </Row>

                <hr className="my-4 bg-white opacity-25" />

                <Row>
                    <Col className="text-center text-white-50">
                        <p className="mb-0">&copy; {new Date().getFullYear()} {t('navbar.brand')} Mental Health Clinic. {t('footer.rights')}</p>
                    </Col>
                </Row>
            </Container>
        </footer>
    );
};

export default Footer;
