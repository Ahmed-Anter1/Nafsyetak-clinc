import React, { useState } from 'react';
import { Container, Row, Col, Card, Accordion, Button, Tabs, Tab, Form, InputGroup, Spinner, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import axios from '../api/axios';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';

const FAQ = () => {
    const { t } = useTranslation();
    const [activeTab, setActiveTab] = useState('faq');

    // Chat state
    const [chatMessages, setChatMessages] = useState([]);
    const [chatInput, setChatInput] = useState('');
    const [chatLoading, setChatLoading] = useState(false);

    // Infographic state
    const [infographicTopic, setInfographicTopic] = useState('');
    const [infographicSvg, setInfographicSvg] = useState('');
    const [infographicLoading, setInfographicLoading] = useState(false);

    // Mood state
    const [selectedMood, setSelectedMood] = useState('');
    const [moodSvg, setMoodSvg] = useState('');
    const [moodLoading, setMoodLoading] = useState(false);

    // Tips state
    const [tipsCategory, setTipsCategory] = useState('general');
    const [tips, setTips] = useState('');
    const [tipsLoading, setTipsLoading] = useState(false);

    // FAQ Data
    const faqs = [
        t('faq_page.faqs.items.q1', { returnObjects: true }),
        t('faq_page.faqs.items.q2', { returnObjects: true }),
        t('faq_page.faqs.items.q3', { returnObjects: true }),
        t('faq_page.faqs.items.q4', { returnObjects: true }),
        t('faq_page.faqs.items.q5', { returnObjects: true }),
        t('faq_page.faqs.items.q6', { returnObjects: true }),
        t('faq_page.faqs.items.q7', { returnObjects: true }),
        t('faq_page.faqs.items.q8', { returnObjects: true })
    ];

    // Chat Functions
    const handleSendMessage = async () => {
        if (!chatInput.trim()) return;

        const userMessage = { role: 'user', content: chatInput };
        setChatMessages(prev => [...prev, userMessage]);
        setChatInput('');
        setChatLoading(true);

        try {
            const response = await axios.post('/ai/chat', {
                message: chatInput,
                context: 'mental health support'
            });

            const aiMessage = {
                role: 'assistant',
                content: response.data.response
            };
            setChatMessages(prev => [...prev, aiMessage]);
        } catch (error) {
            console.error('Chat error:', error);
            toast.error(t('faq_page.chat.error') || 'Failed to get response');
        } finally {
            setChatLoading(false);
        }
    };

    // Infographic Functions
    const handleGenerateInfographic = async () => {
        if (!infographicTopic.trim()) {
            toast.error(t('faq_page.infographic.error_empty') || 'Please enter a topic');
            return;
        }

        setInfographicLoading(true);
        try {
            const response = await axios.post('/ai/infographic', {
                topic: infographicTopic
            });

            setInfographicSvg(response.data.svg);
            toast.success(t('faq_page.infographic.success') || 'Infographic generated!');
        } catch (error) {
            console.error('Infographic error:', error);
            toast.error(t('faq_page.infographic.error') || 'Failed to generate');
        } finally {
            setInfographicLoading(false);
        }
    };

    // Mood Functions
    const handleGenerateMoodVisual = async (mood) => {
        setSelectedMood(mood);
        setMoodLoading(true);

        try {
            const response = await axios.post('/ai/mood', {
                mood: mood
            });

            setMoodSvg(response.data.svg);
            toast.success(t('faq_page.mood.success') || 'Visual generated!');
        } catch (error) {
            console.error('Mood visual error:', error);
            toast.error(t('faq_page.mood.error') || 'Failed to generate');
        } finally {
            setMoodLoading(false);
        }
    };

    // Tips Functions
    const handleGenerateTips = async () => {
        setTipsLoading(true);
        try {
            const response = await axios.post('/ai/tips', {
                category: tipsCategory
            });

            setTips(response.data.tips);
            toast.success(t('faq_page.tips.success') || 'Tips generated!');
        } catch (error) {
            console.error('Tips error:', error);
            toast.error(t('faq_page.tips.error') || 'Failed to generate');
        } finally {
            setTipsLoading(false);
        }
    };

    const moods = [
        { name: t('faq_page.mood.moods.happy'), emoji: '😊', value: 'happy' },
        { name: t('faq_page.mood.moods.sad'), emoji: '😢', value: 'sad' },
        { name: t('faq_page.mood.moods.anxious'), emoji: '😰', value: 'anxious' },
        { name: t('faq_page.mood.moods.angry'), emoji: '😠', value: 'angry' },
        { name: t('faq_page.mood.moods.tired'), emoji: '😴', value: 'tired' },
        { name: t('faq_page.mood.moods.excited'), emoji: '🤩', value: 'excited' }
    ];

    return (
        <div>
            {/* Header */}
            <section className="page-header" style={{
                background: 'var(--bg-gradient-primary)',
                padding: '5rem 0 4rem'
            }}>
                <Container>
                    <h1 className="display-4 fw-bold text-white text-center mb-3">
                        {t('faq_page.title')}
                    </h1>
                    <p className="lead text-white text-center">
                        {t('faq_page.subtitle')}
                    </p>
                </Container>
            </section>

            <Container className="my-5">
                <Tabs
                    activeKey={activeTab}
                    onSelect={(k) => setActiveTab(k)}
                    className="mb-4"
                    justify
                >
                    {/* FAQ Tab */}
                    <Tab eventKey="faq" title={t('faq_page.tabs.faq')}>
                        <Row>
                            <Col lg={8} className="mx-auto">
                                <Card className="border-0 shadow-sm">
                                    <Card.Body className="p-4">
                                        <h4 className="fw-bold mb-4">{t('faq_page.faqs.title')}</h4>
                                        <Accordion>
                                            {faqs.map((faq, index) => (
                                                <Accordion.Item key={index} eventKey={index.toString()}>
                                                    <Accordion.Header>{faq.question}</Accordion.Header>
                                                    <Accordion.Body>{faq.answer}</Accordion.Body>
                                                </Accordion.Item>
                                            ))}
                                        </Accordion>
                                    </Card.Body>
                                </Card>
                            </Col>
                        </Row>
                    </Tab>

                    {/* Chat Tab */}

                    {/* <Tab eventKey="chat" title={`💬 ${t('faq_page.tabs.chat')}`}>
                        <Row>
                            <Col lg={8} className="mx-auto">
                                <Card className="border-0 shadow-sm">
                                    <Card.Body className="p-0"> */}
                    {/* Chat Messages */}
                    {/* <div style={{
                                            height: '400px',
                                            overflowY: 'auto',
                                            padding: '1.5rem',
                                            background: '#f8f9fa'
                                        }}>
                                            {chatMessages.length === 0 ? (
                                                <div className="text-center text-muted py-5">
                                                    <div style={{ fontSize: '3rem' }} className="mb-3">🤖</div>
                                                    <p>{t('faq_page.chat.welcome')}</p>
                                                    <p className="small">{t('faq_page.chat.subtitle')}</p>
                                                </div>
                                            ) : (
                                                chatMessages.map((msg, index) => (
                                                    <div
                                                        key={index}
                                                        className={`mb-3 ${msg.role === 'user' ? 'text-end' : 'text-start'}`}
                                                    >
                                                        <div
                                                            className={`d-inline-block p-3 rounded ${msg.role === 'user'
                                                                ? 'bg-primary text-white'
                                                                : 'bg-white'
                                                                }`}
                                                            style={{ maxWidth: '75%' }}
                                                        >
                                                            {msg.content}
                                                        </div>
                                                    </div>
                                                ))
                                            )}
                                            {chatLoading && (
                                                <div className="text-start">
                                                    <div className="d-inline-block p-3 rounded bg-white">
                                                        <Spinner animation="grow" size="sm" className="me-1" />
                                                        <Spinner animation="grow" size="sm" className="me-1" />
                                                        <Spinner animation="grow" size="sm" />
                                                    </div>
                                                </div>
                                            )}
                                        </div> */}

                    {/* Chat Input */}
                    {/* <div className="p-3 border-top">
                                            <InputGroup>
                                                <Form.Control
                                                    placeholder={t('faq_page.chat.placeholder')}
                                                    value={chatInput}
                                                    onChange={(e) => setChatInput(e.target.value)}
                                                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                                                    disabled={chatLoading}
                                                />
                                                <Button
                                                    variant="primary"
                                                    onClick={handleSendMessage}
                                                    disabled={chatLoading || !chatInput.trim()}
                                                >
                                                    {t('faq_page.chat.send')}
                                                </Button>
                                            </InputGroup>
                                        </div> */}
                    {/* </Card.Body>
                                </Card> */}

                    {/* <Alert variant="info" className="mt-3">
                                    <strong>{t('faq_page.chat.disclaimer')}</strong>
                                </Alert>
                            </Col>
                        </Row>
                    </Tab> */}

                    {/* Infographic Tab */}
                    {/* <Tab eventKey="infographic" title={`📊 ${t('faq_page.tabs.infographic')}`}>
                        <Row>
                            <Col lg={8} className="mx-auto">
                                <Card className="border-0 shadow-sm">
                                    <Card.Body className="p-4">
                                        <h4 className="fw-bold mb-4">{t('faq_page.infographic.title')}</h4>
                                        <p className="text-muted mb-4">
                                            {t('faq_page.infographic.subtitle')}
                                        </p>

                                        <InputGroup className="mb-4">
                                            <Form.Control
                                                placeholder={t('faq_page.infographic.placeholder')}
                                                value={infographicTopic}
                                                onChange={(e) => setInfographicTopic(e.target.value)}
                                            />
                                            <Button
                                                variant="primary"
                                                onClick={handleGenerateInfographic}
                                                disabled={infographicLoading}
                                            >
                                                {infographicLoading ? t('faq_page.infographic.generating') : t('faq_page.infographic.generate')}
                                            </Button>
                                        </InputGroup>

                                        {infographicSvg && (
                                            <div className="text-center">
                                                <div
                                                    dangerouslySetInnerHTML={{ __html: infographicSvg }}
                                                    className="mb-3"
                                                />
                                                <Button
                                                    variant="outline-primary"
                                                    onClick={() => {
                                                        const blob = new Blob([infographicSvg], { type: 'image/svg+xml' });
                                                        const url = URL.createObjectURL(blob);
                                                        const a = document.createElement('a');
                                                        a.href = url;
                                                        a.download = 'infographic.svg';
                                                        a.click();
                                                    }}
                                                >
                                                    {t('faq_page.infographic.download')}
                                                </Button>
                                            </div>
                                        )}
                                    </Card.Body>
                                </Card>
                            </Col>
                        </Row>
                    </Tab> */}

                    {/* Mood Tab */}
                    {/* <Tab eventKey="mood" title={`😊 ${t('faq_page.tabs.mood')}`}>
                        <Row>
                            <Col lg={8} className="mx-auto">
                                <Card className="border-0 shadow-sm">
                                    <Card.Body className="p-4">
                                        <h4 className="fw-bold mb-4">{t('faq_page.mood.title')}</h4>
                                        <p className="text-muted mb-4">
                                            {t('faq_page.mood.subtitle')}
                                        </p>

                                        <Row className="mb-4">
                                            {moods.map((mood) => (
                                                <Col key={mood.value} xs={6} md={4} className="mb-3">
                                                    <Button
                                                        variant={selectedMood === mood.value ? 'primary' : 'outline-primary'}
                                                        className="w-100 py-3"
                                                        onClick={() => handleGenerateMoodVisual(mood.value)}
                                                        disabled={moodLoading}
                                                    >
                                                        <div style={{ fontSize: '2rem' }}>{mood.emoji}</div>
                                                        <div>{mood.name}</div>
                                                    </Button>
                                                </Col>
                                            ))}
                                        </Row>

                                        {moodLoading && (
                                            <div className="text-center py-4">
                                                <Spinner animation="border" />
                                                <p className="mt-2">{t('faq_page.mood.generating')}</p>
                                            </div>
                                        )}

                                        {moodSvg && !moodLoading && (
                                            <div className="text-center">
                                                <div
                                                    dangerouslySetInnerHTML={{ __html: moodSvg }}
                                                    className="mb-3"
                                                />
                                            </div>
                                        )}
                                    </Card.Body>
                                </Card>
                            </Col>
                        </Row>
                    </Tab> */}

                    {/* Tips Tab */}
                    {/* <Tab eventKey="tips" title={`💡 ${t('faq_page.tabs.tips')}`}>
                        <Row>
                            <Col lg={8} className="mx-auto">
                                <Card className="border-0 shadow-sm">
                                    <Card.Body className="p-4">
                                        <h4 className="fw-bold mb-4">{t('faq_page.tips.title')}</h4>

                                        <Form.Group className="mb-4">
                                            <Form.Label>{t('faq_page.tips.select_category')}</Form.Label>
                                            <Form.Select
                                                value={tipsCategory}
                                                onChange={(e) => setTipsCategory(e.target.value)}
                                            >
                                                <option value="general">{t('faq_page.tips.categories.general')}</option>
                                                <option value="stress">{t('faq_page.tips.categories.stress')}</option>
                                                <option value="sleep">{t('faq_page.tips.categories.sleep')}</option>
                                                <option value="anxiety">{t('faq_page.tips.categories.anxiety')}</option>
                                                <option value="depression">{t('faq_page.tips.categories.depression')}</option>
                                                <option value="relationships">{t('faq_page.tips.categories.relationships')}</option>
                                            </Form.Select>
                                        </Form.Group>

                                        <Button
                                            variant="primary"
                                            onClick={handleGenerateTips}
                                            disabled={tipsLoading}
                                            className="mb-4"
                                        >
                                            {tipsLoading ? t('faq_page.tips.generating') : t('faq_page.tips.get_tips')}
                                        </Button>

                                        {tips && (
                                            <Alert variant="light" className="border">
                                                <div style={{ whiteSpace: 'pre-wrap' }}>
                                                    {tips}
                                                </div>
                                            </Alert>
                                        )}
                                    </Card.Body>
                                </Card>
                            </Col>
                        </Row>
                    </Tab> */}
                </Tabs>

                {/* CTA Buttons */}
                <Row className="mt-5">
                    <Col className="text-center">
                        <Card className="border-0 bg-light">
                            <Card.Body className="p-4">
                                <h5 className="fw-bold mb-3">{t('faq_page.cta.title')}</h5>
                                <div className="d-flex gap-3 justify-content-center flex-wrap">
                                    <Button as={Link} to="/book" className="border-0 px-5 py-3 fw-bold" style={{ background: 'var(--bg-gradient-primary)', borderRadius: '10px' }}>
                                        {t('faq_page.cta.book_btn')}
                                    </Button>
                                    <Button as={Link} to="/contact" className="border-0 px-5 py-3 fw-bold" style={{ background: 'var(--bg-gradient-secondary)', borderRadius: '10px' }}>
                                        {t('faq_page.cta.contact_btn')}
                                    </Button>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default FAQ;
