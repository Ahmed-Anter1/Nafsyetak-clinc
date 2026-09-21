import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Form, Badge, Spinner } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import axios from '../api/axios';
import { useTranslation } from 'react-i18next';

const Blog = () => {
    const { t, i18n } = useTranslation();
    const [articles, setArticles] = useState([]);
    const [filteredArticles, setFilteredArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');

    useEffect(() => {
        fetchArticles();
    }, []);

    useEffect(() => {
        filterArticles();
    }, [searchTerm, selectedCategory, articles]);

    const fetchArticles = async () => {
        try {
            const response = await axios.get('/articles');
            // Backend already returns only published articles
            setArticles(response.data.articles);
            setFilteredArticles(response.data.articles);
        } catch (error) {
            console.error('Error fetching articles:', error);
        } finally {
            setLoading(false);
        }
    };

    const filterArticles = () => {
        let filtered = articles;

        // Filter by category
        if (selectedCategory !== 'all') {
            filtered = filtered.filter(a => a.category === selectedCategory);
        }

        // Filter by search term
        if (searchTerm) {
            filtered = filtered.filter(a =>
                a.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                a.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        setFilteredArticles(filtered);
    };

    const categories = ['all', ...new Set(articles.map(a => a.category))];

    // Helper to get localized category name
    const getCategoryName = (category) => {
        // Handle hyphenated keys like self-care -> self_care for i18n key compatibility
        const key = category.replace('-', '_');
        return t(`blog_page.categories.${key}`, { defaultValue: category });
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
                        {t('blog_page.title')}
                    </h1>
                    <p className="lead text-white text-center">
                        {t('blog_page.subtitle')}
                    </p>
                </Container>
            </section>

            <Container className="my-5">
                {/* Search & Filter */}
                <Row className="mb-4">
                    <Col md={6} className="mb-3 mb-md-0">
                        <Form.Control
                            type="search"
                            placeholder={t('blog_page.search_placeholder')}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            size="lg"
                            className="shadow-sm border-0"
                            style={{ borderRadius: '15px' }}
                        />
                    </Col>
                    <Col md={6}>
                        <Form.Select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            size="lg"
                            className="border-primary shadow-sm"
                            style={{ borderRadius: '15px', color: 'var(--primary-blue)' }}
                        >
                            {categories.map(cat => (
                                <option key={cat} value={cat}>
                                    {getCategoryName(cat)}
                                </option>
                            ))}
                        </Form.Select>
                    </Col>
                </Row>

                {loading ? (
                    <div className="text-center py-5">
                        <Spinner animation="border" variant="primary" />
                        <p className="mt-3">{t('blog_page.loading')}</p>
                    </div>
                ) : filteredArticles.length === 0 ? (
                    <div className="text-center py-5">
                        {/* Emoji removed per user request */}
                        <h4>{t('blog_page.no_articles')}</h4>
                        <p className="text-muted">
                            {searchTerm || selectedCategory !== 'all'
                                ? t('blog_page.no_articles_text')
                                : t('blog_page.coming_soon')}
                        </p>
                    </div>
                ) : (
                    <>
                        <p className="text-muted mb-4">
                            {t('blog_page.count_text', { count: filteredArticles.length })}
                        </p>
                        <Row>
                            {filteredArticles.map(article => (
                                <Col key={article._id} md={6} lg={4} className="mb-4">
                                    <Card className="h-100 border-0 shadow-sm hover-lift">
                                        <Card.Body className="p-4 d-flex flex-column">
                                            <div className="mb-3">
                                                <Badge bg="primary" className="mb-2">
                                                    {getCategoryName(article.category) || article.category}
                                                </Badge>
                                                <h5 className="fw-bold mb-2">
                                                    {article.title}
                                                </h5>
                                                <p className="text-muted small mb-2">
                                                    {new Date(article.createdAt).toLocaleDateString(i18n.language === 'ar' ? 'ar-EG' : 'en-US', {
                                                        year: 'numeric',
                                                        month: 'long',
                                                        day: 'numeric'
                                                    })}
                                                </p>
                                            </div>
                                            <Card.Text className="flex-grow-1 text-muted">
                                                {article.excerpt}
                                            </Card.Text>
                                            <Button
                                                as={Link}
                                                to={`/blog/${article.slug}`}
                                                className="mt-auto border-0 py-2"
                                                style={{
                                                    background: 'var(--bg-gradient-primary)',
                                                    borderRadius: '12px'
                                                }}
                                            >
                                                {t('blog_page.read_more')}
                                            </Button>
                                        </Card.Body>
                                    </Card>
                                </Col>
                            ))}
                        </Row>
                    </>
                )}
            </Container>
        </div>
    );
};

export default Blog;
