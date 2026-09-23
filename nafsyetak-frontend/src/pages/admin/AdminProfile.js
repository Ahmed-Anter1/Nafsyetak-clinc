import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Form, Button, Table, Badge, Modal, Alert, Spinner } from 'react-bootstrap';
import axios, { resolveMediaUrl } from '../../api/axios';
import { toast } from 'react-toastify';

const AdminProfile = () => {
    const [settings, setSettings] = useState(null);
    const [admins, setAdmins] = useState([]);
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [showAdminModal, setShowAdminModal] = useState(false);
    const [selectedAdmin, setSelectedAdmin] = useState(null);
    const [adminForm, setAdminForm] = useState({ name: '', email: '', password: '' });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [settingsRes, adminsRes] = await Promise.all([
                axios.get('/admin/settings'),
                axios.get('/admin/users?role=admin')
            ]);
            setSettings(settingsRes.data.settings);
            setAdmins(adminsRes.data.users || []);
        } catch (error) {
            console.error('Error fetching admin data:', error);
            toast.error('فشل تحميل البيانات');
        } finally {
            setLoading(false);
        }
    };

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('image', file);

        setUploading(true);
        try {
            const response = await axios.post('/admin/upload-doctor-photo', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            toast.success('تم تحديث صورة الطبيب بنجاح');
            // Refresh settings if needed or just update local state
            setSettings({ ...settings, doctorImage: response.data.imageUrl });
        } catch (error) {
            console.error('Error uploading image:', error);
            toast.error('فشل تحميل الصورة');
        } finally {
            setUploading(false);
        }
    };

    const handleAdminSubmit = async (e) => {
        e.preventDefault();
        try {
            if (selectedAdmin) {
                await axios.patch(`/admin/users/${selectedAdmin._id}`, adminForm);
                toast.success('تم تحديث بيانات المدير');
            } else {
                await axios.post('/admin/users', { ...adminForm, role: 'admin' });
                toast.success('تم إضافة مدير جديد');
            }
            setShowAdminModal(false);
            fetchData();
        } catch (error) {
            toast.error(error.response?.data?.message || 'فشل تنفيذ العملية');
        }
    };

    if (loading) return <div className="text-center py-5"><Spinner animation="border" variant="primary" /></div>;

    return (
        <div>
            <h2 className="fw-bold mb-4">الإعدادات والملف الشخصي</h2>

            <Row>
                {/* Doctor Picture Management */}
                <Col lg={6} className="mb-4">
                    <Card className="border-0 shadow-sm">
                        <Card.Body className="p-4">
                            <h5 className="fw-bold mb-4">صورة الطبيب (الصفحة الرئيسية)</h5>
                            <div className="text-center mb-4">
                                <img
                                    src={resolveMediaUrl(settings?.doctorImage, '/dr-photo.jpg')}
                                    alt="Doctor"
                                    className="img-fluid rounded-circle shadow-sm mb-3"
                                    style={{ width: '200px', height: '200px', objectFit: 'cover', border: '5px solid var(--gray-100)' }}
                                />
                                <Form.Group controlId="formFile" className="mb-3">
                                    <Form.Label className="btn border-0 text-white px-4 py-2" style={{ background: 'var(--bg-gradient-secondary)', borderRadius: '10px', cursor: 'pointer' }}>
                                        {uploading ? 'جاري التحميل...' : 'تغيير الصورة'}
                                        <Form.Control type="file" onChange={handleImageUpload} hidden accept="image/*" />
                                    </Form.Label>
                                </Form.Group>
                                <p className="small text-muted">يفضل استخدام صورة مربعة بحجم 800x800 بكسل</p>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>

                {/* Admin Management */}
                <Col lg={6} className="mb-4">
                    <Card className="border-0 shadow-sm h-100">
                        <Card.Body className="p-4">
                            <div className="d-flex justify-content-between align-items-center mb-4">
                                <h5 className="fw-bold mb-0">إدارة المديرين</h5>
                                <Button
                                    className="border-0 px-3 py-2"
                                    style={{ background: 'var(--bg-gradient-primary)', borderRadius: '10px' }}
                                    onClick={() => {
                                        setSelectedAdmin(null);
                                        setAdminForm({ name: '', email: '', password: '' });
                                        setShowAdminModal(true);
                                    }}
                                >
                                    إضافة مدير
                                </Button>
                            </div>

                            <Table hover responsive className="align-middle">
                                <thead>
                                    <tr>
                                        <th>الاسم</th>
                                        <th>البريد</th>
                                        <th>الإجراءات</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {admins.map(admin => (
                                        <tr key={admin._id}>
                                            <td>{admin.name}</td>
                                            <td>{admin.email}</td>
                                            <td>
                                                <Button
                                                    variant="link"
                                                    className="text-primary p-0 me-3"
                                                    onClick={() => {
                                                        setSelectedAdmin(admin);
                                                        setAdminForm({ name: admin.name, email: admin.email, password: '' });
                                                        setShowAdminModal(true);
                                                    }}
                                                >
                                                    تعديل
                                                </Button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            {/* Admin Modal */}
            <Modal show={showAdminModal} onHide={() => setShowAdminModal(false)} centered>
                <Modal.Header closeButton>
                    <Modal.Title className="fw-bold">{selectedAdmin ? 'تعديل مدير' : 'إضافة مدير جديد'}</Modal.Title>
                </Modal.Header>
                <Form onSubmit={handleAdminSubmit}>
                    <Modal.Body className="p-4">
                        <Form.Group className="mb-3">
                            <Form.Label>الاسم الكامل</Form.Label>
                            <Form.Control
                                type="text"
                                value={adminForm.name}
                                onChange={(e) => setAdminForm({ ...adminForm, name: e.target.value })}
                                required
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>البريد الإلكتروني</Form.Label>
                            <Form.Control
                                type="email"
                                value={adminForm.email}
                                onChange={(e) => setAdminForm({ ...adminForm, email: e.target.value })}
                                required
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>{selectedAdmin ? 'كلمة المرور الجديدة (اختياري)' : 'كلمة المرور'}</Form.Label>
                            <Form.Control
                                type="password"
                                value={adminForm.password}
                                onChange={(e) => setAdminForm({ ...adminForm, password: e.target.value })}
                                required={!selectedAdmin}
                            />
                        </Form.Group>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="light" onClick={() => setShowAdminModal(false)}>إلغاء</Button>
                        <Button
                            type="submit"
                            className="border-0 px-4"
                            style={{ background: 'var(--bg-gradient-primary)', borderRadius: '10px' }}
                        >
                            {selectedAdmin ? 'تحديث' : 'إضافة'}
                        </Button>
                    </Modal.Footer>
                </Form>
            </Modal>
        </div>
    );
};

export default AdminProfile;
