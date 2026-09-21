import React, { useState, useEffect } from 'react';
import { Table, Button, Badge, Spinner, Form, Row, Col, Alert } from 'react-bootstrap';
import axios from '../../api/axios';
import { toast } from 'react-toastify';

const Bookings = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        try {
            const response = await axios.get('/bookings');
            setBookings(response.data.bookings);
        } catch (error) {
            console.error('Error fetching bookings:', error);
            toast.error('فشل تحميل الحجوزات');
        } finally {
            setLoading(false);
        }
    };

    const handleStatusChange = async (bookingId, newStatus) => {
        try {
            await axios.patch(`/bookings/${bookingId}`, { status: newStatus });
            toast.success('تم تحديث حالة الحجز');
            fetchBookings();
        } catch (error) {
            console.error('Error updating booking:', error);
            toast.error(error.response?.data?.message || 'فشل تحديث الحجز');
        }
    };

    const filteredBookings = bookings.filter(b => {
        if (filter === 'all') return true;
        return b.status === filter;
    });

    const getStatusBadge = (status) => {
        const statusConfig = {
            confirmed: { variant: 'success', text: 'مؤكد' },
            pending: { variant: 'warning', text: 'قيد الانتظار' },
            cancelled: { variant: 'danger', text: 'ملغي' },
            completed: { variant: 'secondary', text: 'مكتمل' }
        };
        const config = statusConfig[status] || { variant: 'secondary', text: status };
        return <Badge bg={config.variant}>{config.text}</Badge>;
    };

    if (loading) {
        return (
            <div className="text-center py-5">
                <Spinner animation="border" />
                <p className="mt-3">جاري تحميل الحجوزات...</p>
            </div>
        );
    }

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="fw-bold mb-0">إدارة الحجوزات</h2>
                <Badge
                    style={{ background: 'var(--bg-gradient-primary)', border: 'none', padding: '8px 15px', borderRadius: '20px' }}
                >
                    {bookings.length} حجز
                </Badge>
            </div>

            {/* Filter */}
            <Row className="mb-4">
                <Col md={4}>
                    <Form.Select value={filter} onChange={(e) => setFilter(e.target.value)}>
                        <option value="all">جميع الحجوزات</option>
                        <option value="pending">قيد الانتظار</option>
                        <option value="confirmed">مؤكد</option>
                        <option value="completed">مكتمل</option>
                        <option value="cancelled">ملغي</option>
                    </Form.Select>
                </Col>
            </Row>

            {filteredBookings.length === 0 ? (
                <Alert variant="info">لا توجد حجوزات</Alert>
            ) : (
                <div className="table-responsive">
                    <Table striped hover className="bg-white">
                        <thead>
                            <tr>
                                <th>المستخدم</th>
                                <th>الخدمة</th>
                                <th>التاريخ</th>
                                <th>الوقت</th>
                                <th>الحالة</th>
                                <th>الملاحظات</th>
                                <th>الإجراءات</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredBookings.map(booking => (
                                <tr key={booking._id}>
                                    <td>
                                        {booking.user?.name}<br />
                                        <small className="text-muted">{booking.user?.email}</small>
                                    </td>
                                    <td>{booking.service?.name || 'خدمة محذوفة'}</td>
                                    <td>{new Date(booking.date).toLocaleDateString('ar-EG')}</td>
                                    <td>{booking.time}</td>
                                    <td>{getStatusBadge(booking.status)}</td>
                                    <td>{booking.notes || '-'}</td>
                                    <td>
                                        <Form.Select
                                            size="sm"
                                            value={booking.status}
                                            onChange={(e) => handleStatusChange(booking._id, e.target.value)}
                                            style={{ minWidth: '120px' }}
                                        >
                                            <option value="pending">قيد الانتظار</option>
                                            <option value="confirmed">مؤكد</option>
                                            <option value="completed">مكتمل</option>
                                            <option value="cancelled">ملغي</option>
                                        </Form.Select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </div>
            )}
        </div>
    );
};

export default Bookings;
