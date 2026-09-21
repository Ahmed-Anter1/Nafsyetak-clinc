import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Badge, Spinner, Alert, Button } from 'react-bootstrap';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from '../api/axios';
import { useTranslation } from 'react-i18next';

const BlogArticle = () => {
    const { t, i18n } = useTranslation();
    const { slug } = useParams();
    const navigate = useNavigate();
    const [article, setArticle] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchArticle();
    }, [slug]);

    const fetchArticle = async () => {
        try {
            const response = await axios.get(`/articles/${slug}`);
            setArticle(response.data.article);
        } catch (error) {
            console.error('Error fetching article:', error);
            setError(t('blog_article.error_loading'));
        } finally {
            setLoading(false);
        }
    };

    // Helper to get category name from blog_page translations
    const getCategoryName = (category) => {
        const key = category.replace('-', '_');
        return t(`blog_page.categories.${key}`, { defaultValue: category });
    };

    if (loading) {
        return (
            <Container className="my-5 text-center">
                <Spinner animation="border" variant="primary" />
                <p className="mt-3">{t('blog_article.loading')}</p>
            </Container>
        );
    }

    if (error || !article) {
        return (
            <Container className="my-5">
                <Alert variant="danger">{error || t('blog_article.not_found')}</Alert>
                <Button as={Link} to="/blog" variant="primary">
                    {t('blog_article.back_to_blog')}
                </Button>
            </Container>
        );
    }

    return (
        <div>
            {/* Article Header */}
            <section className="page-header" style={{
                background: 'var(--bg-gradient-calm)',
                padding: '5rem 0 3rem'
            }}>
                <Container>
                    <Row className="justify-content-center">
                        <Col lg={8} className="text-center text-white">
                            <Badge bg="light" text="primary" className="mb-3 fs-6">
                                {getCategoryName(article.category)}
                            </Badge>
                            <h1 className="display-5 fw-bold mb-3">
                                {article.title}
                            </h1>
                            <p className="mb-3">
                                <small>
                                    {new Date(article.createdAt).toLocaleDateString(
                                        i18n.language === 'ar' ? 'ar-EG' : 'en-US',
                                        {
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric'
                                        }
                                    )}
                                </small>
                            </p>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* Article Content */}
            <Container className="my-5">
                <Row className="justify-content-center">
                    <Col lg={8}>
                        <Card className="border-0 shadow-sm mb-4">
                            <Card.Body className="p-4 p-lg-5">
                                {/* Excerpt */}
                                <p className="lead fw-bold mb-4">
                                    {article.excerpt}
                                </p>

                                {/* Main Content */}
                                <div
                                    className="article-content"
                                    style={{
                                        lineHeight: '1.8',
                                        fontSize: '1.1rem'
                                    }}
                                >
                                    {article.content.split('\n\n').map((paragraph, index) => (
                                        <p key={index} className="mb-4">
                                            {paragraph}
                                        </p>
                                    ))}
                                </div>

                                {/* Tags */}
                                {article.tags && article.tags.length > 0 && (
                                    <div className="mt-5 pt-4 border-top">
                                        <h6 className="text-muted mb-3">{t('blog_article.tags')}:</h6>
                                        {article.tags.map((tag, index) => (
                                            <Badge
                                                key={index}
                                                bg="light"
                                                text="dark"
                                                className="me-2 mb-2"
                                            >
                                                #{tag}
                                            </Badge>
                                        ))}
                                    </div>
                                )}
                            </Card.Body>
                        </Card>

                        {/* CTA Section */}
                        <Card className="border-0 bg-light mb-4">
                            <Card.Body className="p-4 text-center">
                                <h5 className="fw-bold mb-3">{t('blog_article.cta.title')}</h5>
                                <p className="text-muted mb-3">
                                    {t('blog_article.cta.subtitle')}
                                </p>
                                <div className="d-flex gap-3 justify-content-center flex-wrap">
                                    <Button
                                        as={Link}
                                        to="/book"
                                        className="border-0 px-4 py-2"
                                        style={{ background: 'var(--bg-gradient-primary)', borderRadius: '10px' }}
                                    >
                                        {t('blog_article.cta.book')}
                                    </Button>
                                    <Button
                                        as={Link}
                                        to="/contact"
                                        className="border-0 px-4 py-2"
                                        style={{ background: 'var(--bg-gradient-secondary)', borderRadius: '10px' }}
                                    >
                                        {t('blog_article.cta.contact')}
                                    </Button>
                                </div>
                            </Card.Body>
                        </Card>

                        {/* Back Button */}
                        <div className="text-center">
                            <Button
                                as={Link}
                                to="/blog"
                                variant="link"
                                className="text-decoration-none fw-bold"
                                style={{ color: 'var(--primary-blue)' }}
                            >
                                ← {t('blog_article.back_to_blog')}
                            </Button>
                        </div>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default BlogArticle;
