import React from 'react';
import { useTranslation } from 'react-i18next';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const About = () => {
    const { t } = useTranslation();
    return (
        <div>
            {/* Hero Section */}
            <section className="page-header" style={{
                background: 'var(--bg-gradient-primary)',
                padding: '5rem 0 4rem'
            }}>
                <Container>
                    <h1 className="display-4 fw-bold text-white text-center mb-3">
                        {t('about.title')}
                    </h1>
                    <p className="lead text-white text-center">
                        {t('about.subtitle')}
                    </p>
                </Container>
            </section>

            {/* Our Story */}
            <section className="my-5 py-5">
                <Container>
                    <Row className="align-items-center">
                        <Col md={6} className="mb-4 mb-md-0">
                            <h2 className="fw-bold mb-4">{t('about.story.title')}</h2>
                            <p className="lead mb-3">
                                {t('about.story.p1')}
                            </p>
                            <p className="text-muted">
                                {t('about.story.p2')}
                            </p>
                        </Col>
                        <Col md={6}>
                            <div className="p-5 rounded" style={{
                                background: 'var(--bg-gradient-calm)',
                                color: 'white'
                            }}>
                                <div className="text-center mb-4">
                                    <Link to="/">
                                        <img
                                            src="/logo-light.png"
                                            alt="Nafsyetak Logo"
                                            height="60"
                                        />
                                    </Link>
                                </div>
                                <h4 className="fw-bold text-center mb-3">{t('about.vision.title')}</h4>
                                <p className="text-center">
                                    {t('about.vision.text')}
                                </p>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* Our Mission */}
            <section className="my-5 py-5 bg-light">
                <Container>
                    <h2 className="fw-bold text-center mb-5">{t('about.mission.title')}</h2>
                    <Row>
                        <Col md={4} className="mb-4">
                            <Card className="text-center h-100 border-0 shadow-sm">
                                <Card.Body className="p-4">
                                    <div className="mb-3 d-none"></div>
                                    <Card.Title className="fw-bold mb-3">{t('about.mission.cards.comprehensive.title')}</Card.Title>
                                    <Card.Text>
                                        {t('about.mission.cards.comprehensive.text')}
                                    </Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col md={4} className="mb-4">
                            <Card className="text-center h-100 border-0 shadow-sm">
                                <Card.Body className="p-4">
                                    <div className="mb-3 d-none"></div>
                                    <Card.Title className="fw-bold mb-3">{t('about.mission.cards.privacy.title')}</Card.Title>
                                    <Card.Text>
                                        {t('about.mission.cards.privacy.text')}
                                    </Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col md={4} className="mb-4">
                            <Card className="text-center h-100 border-0 shadow-sm">
                                <Card.Body className="p-4">
                                    <div className="mb-3 d-none"></div>
                                    <Card.Title className="fw-bold mb-3">{t('about.mission.cards.quality.title')}</Card.Title>
                                    <Card.Text>
                                        {t('about.mission.cards.quality.text')}
                                    </Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* Our Approach */}
            <section className="my-5 py-5">
                <Container>
                    <h2 className="fw-bold text-center mb-5">{t('about.approach.title')}</h2>
                    <Row>
                        <Col lg={6} className="mb-4">
                            <Card className="border-0 shadow-sm h-100">
                                <Card.Body className="p-4">
                                    <h5 className="fw-bold mb-3">{t('about.approach.cards.evidence.title')}</h5>
                                    <p>
                                        {t('about.approach.cards.evidence.text')}
                                    </p>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col lg={6} className="mb-4">
                            <Card className="border-0 shadow-sm h-100">
                                <Card.Body className="p-4">
                                    <h5 className="fw-bold mb-3">{t('about.approach.cards.collaborative.title')}</h5>
                                    <p>
                                        {t('about.approach.cards.collaborative.text')}
                                    </p>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col lg={6} className="mb-4">
                            <Card className="border-0 shadow-sm h-100">
                                <Card.Body className="p-4">
                                    <h5 className="fw-bold mb-3">{t('about.approach.cards.growth.title')}</h5>
                                    <p>
                                        {t('about.approach.cards.growth.text')}
                                    </p>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col lg={6} className="mb-4">
                            <Card className="border-0 shadow-sm h-100">
                                <Card.Body className="p-4">
                                    <h5 className="fw-bold mb-3">{t('about.approach.cards.tech.title')}</h5>
                                    <p>
                                        {t('about.approach.cards.tech.text')}
                                    </p>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* Therapy Types Section */}
            <section className="py-5" style={{ background: 'var(--gray-50)' }}>
                <Container>
                    <div className="text-center mb-5">
                        <h2 className="fw-bold mb-3">{t('about.therapy_types.title')}</h2>
                        <p className="lead text-muted mx-auto" style={{ maxWidth: '800px' }}>
                            {t('about.therapy_types.subtitle')}
                        </p>
                    </div>
                    <Row>
                        {['cbt', 'dbt', 'psychodynamic', 'humanistic', 'behavior', 'couples_family'].map((type) => (
                            <Col key={type} md={6} lg={4} className="mb-4">
                                <Card className="h-100 border-0 shadow-sm hover-lift">
                                    <Card.Body className="p-4">
                                        <h5 className="fw-bold mb-3" style={{ color: 'var(--primary-blue-light)' }}>
                                            {t(`about.therapy_types.${type}.title`)}
                                        </h5>
                                        <p className="mb-0 text-muted">
                                            {t(`about.therapy_types.${type}.text`)}
                                        </p>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>

                    <div className="mt-5 p-4 bg-white rounded shadow-sm border-start border-4 border-info">
                        <h4 className="fw-bold mb-3">{t('about.therapy_types.counseling.title')}</h4>
                        <p className="lead mb-0">{t('about.therapy_types.counseling.text')}</p>
                    </div>
                </Container>
            </section>

            {/* Our Values */}
            <section className="my-5 py-5 bg-light">
                <Container>
                    <h2 className="fw-bold text-center mb-5">{t('about.values.title')}</h2>
                    <Row className="justify-content-center">
                        <Col md={10} lg={8}>
                            <div className="mb-4 p-4 bg-white rounded shadow-sm">
                                <h5 className="fw-bold mb-2">{t('about.values.items.empathy.title')}</h5>
                                <p className="mb-0 text-muted">
                                    {t('about.values.items.empathy.text')}
                                </p>
                            </div>
                            <div className="mb-4 p-4 bg-white rounded shadow-sm">
                                <h5 className="fw-bold mb-2">{t('about.values.items.learning.title')}</h5>
                                <p className="mb-0 text-muted">
                                    {t('about.values.items.learning.text')}
                                </p>
                            </div>
                            <div className="mb-4 p-4 bg-white rounded shadow-sm">
                                <h5 className="fw-bold mb-2">{t('about.values.items.inclusion.title')}</h5>
                                <p className="mb-0 text-muted">
                                    {t('about.values.items.inclusion.text')}
                                </p>
                            </div>
                            <div className="p-4 bg-white rounded shadow-sm">
                                <h5 className="fw-bold mb-2">{t('about.values.items.hope.title')}</h5>
                                <p className="mb-0 text-muted">
                                    {t('about.values.items.hope.text')}
                                </p>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* CTA Section */}
            <section className="my-5 py-5">
                <Container>
                    <div className="text-center p-5 rounded shadow" style={{
                        background: 'var(--bg-gradient-calm)',
                        color: 'white'
                    }}>
                        <h2 className="fw-bold mb-3">{t('about.cta.title')}</h2>
                        <p className="lead mb-4">
                            {t('about.cta.text')}
                        </p>
                        <div className="d-flex gap-3 justify-content-center flex-wrap">
                            <Button as={Link} to="/book" variant="light" size="lg">
                                {t('about.cta.book')}
                            </Button>
                            <Button as={Link} to="/contact" variant="outline-light" size="lg">
                                {t('about.cta.contact')}
                            </Button>
                            <Button as={Link} to="/services" variant="outline-light" size="lg">
                                {t('about.cta.services')}
                            </Button>
                        </div>
                    </div>
                </Container>
            </section>
        </div>
    );
};

export default About;
