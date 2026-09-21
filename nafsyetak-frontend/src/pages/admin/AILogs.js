import React, { useState, useEffect } from 'react';
import { Table, Badge, Spinner, Form, Row, Col, Alert } from 'react-bootstrap';
import axios from '../../api/axios';

const AILogs = () => {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        fetchLogs();
    }, []);

    const fetchLogs = async () => {
        try {
            const response = await axios.get('/admin/ai-logs');
            setLogs(response.data.logs || []);
        } catch (error) {
            console.error('Error fetching AI logs:', error);
            setLogs([]);
        } finally {
            setLoading(false);
        }
    };

    const filteredLogs = logs.filter(log => {
        if (filter === 'all') return true;
        return log.questionType === filter;
    });

    const typeNames = {
        chat: 'محادثة',
        infographic: 'إنفوجرافيك',
        mood: 'مرئيات المزاج',
        tips: 'نصائح'
    };

    if (loading) {
        return (
            <div className="text-center py-5">
                <Spinner animation="border" variant="primary" />
                <p className="mt-3 text-muted">جاري تحميل السجلات...</p>
            </div>
        );
    }

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="fw-bold mb-0">سجلات الذكاء الاصطناعي</h2>
                <Badge
                    style={{ background: 'var(--bg-gradient-primary)', border: '0' }}
                    className="px-3 py-2"
                >
                    {logs.length} استفسار
                </Badge>
            </div>

            {/* Filter */}
            <Row className="mb-4">
                <Col md={4}>
                    <Form.Label className="small fw-bold text-muted">تصفية حسب النوع</Form.Label>
                    <Form.Select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="border-0 shadow-sm"
                        style={{ borderRadius: '10px' }}
                    >
                        <option value="all">جميع الاستفسارات</option>
                        <option value="chat">محادثات</option>
                        <option value="infographic">إنفوجرافيك</option>
                        <option value="mood">مرئيات المزاج</option>
                        <option value="tips">نصائح</option>
                    </Form.Select>
                </Col>
            </Row>

            {filteredLogs.length === 0 ? (
                <Alert variant="info" className="border-0 shadow-sm" style={{ borderRadius: '15px' }}>
                    {logs.length === 0
                        ? 'لا توجد سجلات للذكاء الاصطناعي حتى الآن'
                        : 'لا توجد سجلات لهذا النوع'
                    }
                </Alert>
            ) : (
                <div className="table-responsive bg-white rounded shadow-sm">
                    <Table hover className="align-middle mb-0">
                        <thead className="bg-light">
                            <tr>
                                <th className="ps-4 border-0">التاريخ والوقت</th>
                                <th className="border-0">المستخدم</th>
                                <th className="border-0">النوع</th>
                                <th className="border-0">السؤال</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredLogs.map(log => (
                                <tr key={log._id}>
                                    <td className="ps-4 text-muted small">
                                        {new Date(log.createdAt).toLocaleString('ar-EG')}
                                    </td>
                                    <td className="fw-bold">{log.user?.name || 'مستخدم محذوف'}</td>
                                    <td>
                                        <Badge
                                            bg="light"
                                            className="text-primary border px-3 py-2"
                                            style={{ borderRadius: '8px' }}
                                        >
                                            {typeNames[log.questionType] || log.questionType}
                                        </Badge>
                                    </td>
                                    <td>
                                        <div className="text-muted" style={{ maxWidth: '400px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                            {log.question}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </div>
            )}

            {/* Statistics */}
            {logs.length > 0 && (
                <Row className="mt-5">
                    <Col>
                        <div className="p-4 bg-white rounded shadow-sm border-0">
                            <h5 className="fw-bold mb-4">إحصائيات الاستخدام</h5>
                            <Row className="text-center g-4">
                                <Col sm={6} md={3}>
                                    <div className="p-3 rounded bg-light">
                                        <p className="mb-1 text-muted small">محادثات</p>
                                        <h3 className="fw-bold mb-0 text-primary">
                                            {logs.filter(l => l.questionType === 'chat').length}
                                        </h3>
                                    </div>
                                </Col>
                                <Col sm={6} md={3}>
                                    <div className="p-3 rounded bg-light">
                                        <p className="mb-1 text-muted small">إنفوجرافيك</p>
                                        <h3 className="fw-bold mb-0 text-primary">
                                            {logs.filter(l => l.questionType === 'infographic').length}
                                        </h3>
                                    </div>
                                </Col>
                                <Col sm={6} md={3}>
                                    <div className="p-3 rounded bg-light">
                                        <p className="mb-1 text-muted small">مرئيات المزاج</p>
                                        <h3 className="fw-bold mb-0 text-primary">
                                            {logs.filter(l => l.questionType === 'mood').length}
                                        </h3>
                                    </div>
                                </Col>
                                <Col sm={6} md={3}>
                                    <div className="p-3 rounded bg-light">
                                        <p className="mb-1 text-muted small">نصائح</p>
                                        <h3 className="fw-bold mb-0 text-primary">
                                            {logs.filter(l => l.questionType === 'tips').length}
                                        </h3>
                                    </div>
                                </Col>
                            </Row>
                        </div>
                    </Col>
                </Row>
            )}
        </div>
    );
};

export default AILogs;
