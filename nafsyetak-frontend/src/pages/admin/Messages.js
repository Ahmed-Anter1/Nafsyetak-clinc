import React, { useState, useEffect } from 'react';
import { Table, Button, Badge, Spinner, Modal, Alert } from 'react-bootstrap';
import axios from '../../api/axios';
import { toast } from 'react-toastify';

const Messages = () => {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [selectedMessage, setSelectedMessage] = useState(null);

    useEffect(() => {
        fetchMessages();
    }, []);

    const fetchMessages = async () => {
        try {
            const response = await axios.get('/contact');
            setMessages(response.data.messages);
        } catch (error) {
            console.error('Error fetching messages:', error);
            toast.error('فشل تحميل الرسائل');
        } finally {
            setLoading(false);
        }
    };

    const handleView = (message) => {
        setSelectedMessage(message);
        setShowModal(true);

        // Mark as read
        if (!message.isRead) {
            handleMarkAsRead(message._id);
        }
    };

    const handleMarkAsRead = async (messageId) => {
        try {
            await axios.patch(`/contact/${messageId}`, { isRead: true });
            fetchMessages();
        } catch (error) {
            console.error('Error marking as read:', error);
        }
    };

    const handleDelete = async (messageId) => {
        if (!window.confirm('هل أنت متأكد من حذف هذه الرسالة؟')) return;

        try {
            await axios.delete(`/contact/${messageId}`);
            toast.success('تم حذف الرسالة بنجاح');
            fetchMessages();
        } catch (error) {
            console.error('Error deleting message:', error);
            toast.error(error.response?.data?.message || 'فشل حذف الرسالة');
        }
    };

    const unreadCount = messages.filter(m => !m.isRead).length;

    if (loading) {
        return (
            <div className="text-center py-5">
                <Spinner animation="border" />
                <p className="mt-3">جاري تحميل الرسائل...</p>
            </div>
        );
    }

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="fw-bold mb-0">الرسائل</h2>
                <div>
                    <Badge
                        className="me-2"
                        style={{ background: 'var(--bg-gradient-primary)', border: 'none', padding: '8px 15px', borderRadius: '20px' }}
                    >
                        {messages.length} رسالة
                    </Badge>
                    {unreadCount > 0 && (
                        <Badge
                            bg="danger"
                            style={{ padding: '8px 15px', borderRadius: '20px' }}
                        >
                            {unreadCount} غير مقروءة
                        </Badge>
                    )}
                </div>
            </div>

            {messages.length === 0 ? (
                <Alert variant="info">لا توجد رسائل</Alert>
            ) : (
                <div className="table-responsive">
                    <Table striped hover className="bg-white">
                        <thead>
                            <tr>
                                <th>الاسم</th>
                                <th>البريد الإلكتروني</th>
                                <th>الموضوع</th>
                                <th>التاريخ</th>
                                <th>الحالة</th>
                                <th>الإجراءات</th>
                            </tr>
                        </thead>
                        <tbody>
                            {messages.map(message => (
                                <tr
                                    key={message._id}
                                    className={!message.isRead ? 'table-primary' : ''}
                                >
                                    <td>
                                        <strong>{message.name}</strong>
                                        {!message.isRead && <Badge bg="danger" className="ms-2 small">جديد</Badge>}
                                    </td>
                                    <td>{message.email}</td>
                                    <td>{message.subject}</td>
                                    <td>{new Date(message.createdAt).toLocaleDateString('ar-EG')}</td>
                                    <td>
                                        <Badge bg={message.isRead ? 'success' : 'warning'}>
                                            {message.isRead ? 'مقروءة' : 'غير مقروءة'}
                                        </Badge>
                                    </td>
                                    <td>
                                        <Button
                                            variant="outline-primary"
                                            size="sm"
                                            className="me-2"
                                            onClick={() => handleView(message)}
                                        >
                                            عرض
                                        </Button>
                                        <Button
                                            variant="outline-danger"
                                            size="sm"
                                            onClick={() => handleDelete(message._id)}
                                        >
                                            حذف
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </div>
            )}

            {/* View Message Modal */}
            <Modal show={showModal} onHide={() => setShowModal(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>تفاصيل الرسالة</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {selectedMessage && (
                        <>
                            <div className="mb-3">
                                <strong>من:</strong> {selectedMessage.name}
                            </div>
                            <div className="mb-3">
                                <strong>البريد الإلكتروني:</strong> {selectedMessage.email}
                            </div>
                            {selectedMessage.phone && (
                                <div className="mb-3">
                                    <strong>الهاتف:</strong> {selectedMessage.phone}
                                </div>
                            )}
                            <div className="mb-3">
                                <strong>الموضوع:</strong> {selectedMessage.subject}
                            </div>
                            <div className="mb-3">
                                <strong>التاريخ:</strong> {new Date(selectedMessage.createdAt).toLocaleString('ar-EG')}
                            </div>
                            <div className="mb-3">
                                <strong>الرسالة:</strong>
                                <p className="mt-2 p-3 bg-light rounded">
                                    {selectedMessage.message}
                                </p>
                            </div>
                        </>
                    )}
                </Modal.Body>
                <Modal.Footer>
                    <Button
                        variant="secondary"
                        onClick={() => setShowModal(false)}
                        style={{ borderRadius: '10px' }}
                    >
                        إغلاق
                    </Button>
                    {selectedMessage && (
                        <Button
                            className="border-0"
                            href={`mailto:${selectedMessage.email}?subject=Re: ${selectedMessage.subject}`}
                            style={{ background: 'var(--bg-gradient-primary)', borderRadius: '10px' }}
                        >
                            الرد عبر البريد
                        </Button>
                    )}
                </Modal.Footer>
            </Modal>
        </div>
    );
};

export default Messages;
