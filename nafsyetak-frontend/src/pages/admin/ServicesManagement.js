import React, { useState, useEffect, useRef } from 'react';
import { Table, Button, Badge, Spinner, Modal, Form, Alert, Image } from 'react-bootstrap';
import axios from '../../api/axios';
import { toast } from 'react-toastify';

const BACKEND_URL = process.env.REACT_APP_API_URL?.replace('/api', '') || 'http://localhost:5000';

const ServicesManagement = () => {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const fileInputRef = useRef(null);
    const [currentService, setCurrentService] = useState({
        name: '',
        description: '',
        category: 'individual',
        price: '',
        duration: '',
        isActive: true
    });

    useEffect(() => {
        fetchServices();
    }, []);

    const fetchServices = async () => {
        try {
            const response = await axios.get('/services');
            setServices(response.data.services);
        } catch (error) {
            console.error('Error fetching services:', error);
            toast.error('فشل تحميل الخدمات');
        } finally {
            setLoading(false);
        }
    };

    const handleAddNew = () => {
        setCurrentService({
            name: '',
            description: '',
            category: 'individual',
            price: '',
            duration: '',
            isActive: true
        });
        setImageFile(null);
        setImagePreview(null);
        setIsEditing(false);
        setShowModal(true);
    };

    const handleEdit = (service) => {
        setCurrentService(service);
        setImageFile(null);
        setImagePreview(service.image ? `${BACKEND_URL}${service.image}` : null);
        setIsEditing(true);
        setShowModal(true);
    };

    const handleDelete = async (serviceId) => {
        if (!window.confirm('هل أنت متأكد من حذف هذه الخدمة؟')) return;

        try {
            await axios.delete(`/services/${serviceId}`);
            toast.success('تم حذف الخدمة بنجاح');
            fetchServices();
        } catch (error) {
            console.error('Error deleting service:', error);
            toast.error(error.response?.data?.message || 'فشل حذف الخدمة');
        }
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setImageFile(file);
        setImagePreview(URL.createObjectURL(file));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            // Use FormData to support file upload
            const formData = new FormData();
            formData.append('name', currentService.name);
            formData.append('description', currentService.description);
            formData.append('category', currentService.category);
            formData.append('price', currentService.price);
            formData.append('duration', currentService.duration);
            formData.append('isActive', currentService.isActive);
            if (imageFile) {
                formData.append('image', imageFile);
            }

            let response;
            if (isEditing) {
                response = await axios.patch(`/services/${currentService._id}`, formData);
            } else {
                response = await axios.post('/services', formData);
            }

            toast.success(isEditing ? 'تم تحديث الخدمة بنجاح' : 'تمت إضافة الخدمة بنجاح');
            setShowModal(false);
            fetchServices();
        } catch (error) {
            console.error('Error saving service:', error);
            const message = error.response?.data?.message || 'فشل حفظ الخدمة';
            toast.error(message);
        }
    };

    const categoryNames = {
        individual: 'جلسات فردية',
        couples: 'جلسات زوجية',
        family: 'جلسات عائلية',
        package: 'باقة شهرية'
    };

    if (loading) {
        return (
            <div className="text-center py-5">
                <Spinner animation="border" />
                <p className="mt-3">جاري تحميل الخدمات...</p>
            </div>
        );
    }

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="fw-bold mb-0">إدارة الخدمات</h2>
                <Button
                    className="border-0 px-4"
                    onClick={handleAddNew}
                    style={{ background: 'var(--bg-gradient-primary)', borderRadius: '10px' }}
                >
                    + إضافة خدمة جديدة
                </Button>
            </div>

            {services.length === 0 ? (
                <Alert variant="info">لا توجد خدمات</Alert>
            ) : (
                <div className="table-responsive">
                    <Table striped hover className="bg-white">
                        <thead>
                            <tr>
                                <th>الصورة</th>
                                <th>اسم الخدمة</th>
                                <th>الفئة</th>
                                <th>السعر</th>
                                <th>المدة</th>
                                <th>الحالة</th>
                                <th>الإجراءات</th>
                            </tr>
                        </thead>
                        <tbody>
                            {services.map(service => (
                                <tr key={service._id}>
                                    <td>
                                        {service.image ? (
                                            <Image
                                                src={`${BACKEND_URL}${service.image}`}
                                                alt={service.name}
                                                style={{ width: '60px', height: '45px', objectFit: 'cover', borderRadius: '8px' }}
                                            />
                                        ) : (
                                            <div style={{
                                                width: '60px', height: '45px', borderRadius: '8px',
                                                background: '#e9ecef', display: 'flex', alignItems: 'center',
                                                justifyContent: 'center', fontSize: '1.2rem'
                                            }}>
                                                🖼️
                                            </div>
                                        )}
                                    </td>
                                    <td>{service.name}</td>
                                    <td>{categoryNames[service.category]}</td>
                                    <td>{service.price} جنيه</td>
                                    <td>{service.duration} دقيقة</td>
                                    <td>
                                        <Badge bg={service.isActive ? 'success' : 'secondary'}>
                                            {service.isActive ? 'متاح' : 'غير متاح'}
                                        </Badge>
                                    </td>
                                    <td>
                                        <Button
                                            variant="outline-primary"
                                            size="sm"
                                            className="me-2"
                                            onClick={() => handleEdit(service)}
                                        >
                                            تعديل
                                        </Button>
                                        <Button
                                            variant="outline-danger"
                                            size="sm"
                                            onClick={() => handleDelete(service._id)}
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

            {/* Add/Edit Service Modal */}
            <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
                <Modal.Header closeButton>
                    <Modal.Title>{isEditing ? 'تعديل الخدمة' : 'إضافة خدمة جديدة'}</Modal.Title>
                </Modal.Header>
                <Form onSubmit={handleSubmit}>
                    <Modal.Body>
                        <Form.Group className="mb-3">
                            <Form.Label>اسم الخدمة *</Form.Label>
                            <Form.Control
                                type="text"
                                value={currentService.name}
                                onChange={(e) => setCurrentService({ ...currentService, name: e.target.value })}
                                required
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>الوصف *</Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={3}
                                value={currentService.description}
                                onChange={(e) => setCurrentService({ ...currentService, description: e.target.value })}
                                required
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>الفئة *</Form.Label>
                            <Form.Select
                                value={currentService.category}
                                onChange={(e) => setCurrentService({ ...currentService, category: e.target.value })}
                                required
                            >
                                <option value="individual">جلسات فردية</option>
                                <option value="couples">جلسات زوجية</option>
                                <option value="family">جلسات عائلية</option>
                                <option value="package">باقة شهرية</option>
                            </Form.Select>
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>السعر (جنيه) *</Form.Label>
                            <Form.Control
                                type="number"
                                value={currentService.price}
                                onChange={(e) => setCurrentService({ ...currentService, price: e.target.value })}
                                required
                                min="0"
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>المدة (دقيقة) *</Form.Label>
                            <Form.Control
                                type="number"
                                value={currentService.duration}
                                onChange={(e) => setCurrentService({ ...currentService, duration: e.target.value })}
                                required
                                min="15"
                                step="15"
                            />
                        </Form.Group>

                        {/* Image Upload */}
                        <Form.Group className="mb-3">
                            <Form.Label>صورة الخدمة</Form.Label>
                            <div
                                onClick={() => fileInputRef.current.click()}
                                style={{
                                    border: '2px dashed #dee2e6',
                                    borderRadius: '12px',
                                    padding: '1rem',
                                    cursor: 'pointer',
                                    textAlign: 'center',
                                    background: '#f8f9fa',
                                    transition: 'border-color 0.2s'
                                }}
                                onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--primary-blue-light)'}
                                onMouseLeave={e => e.currentTarget.style.borderColor = '#dee2e6'}
                            >
                                {imagePreview ? (
                                    <div>
                                        <img
                                            src={imagePreview}
                                            alt="preview"
                                            style={{ maxHeight: '180px', maxWidth: '100%', borderRadius: '8px', objectFit: 'cover' }}
                                        />
                                        <p className="text-muted small mt-2 mb-0">اضغط لتغيير الصورة</p>
                                    </div>
                                ) : (
                                    <div className="py-3">
                                        <div style={{ fontSize: '2.5rem' }}>🖼️</div>
                                        <p className="mb-1 fw-semibold">اضغط لرفع صورة</p>
                                        <p className="text-muted small mb-0">PNG، JPG، WEBP — حجم أقصى 5MB</p>
                                    </div>
                                )}
                            </div>
                            <Form.Control
                                ref={fileInputRef}
                                type="file"
                                accept="image/*"
                                onChange={handleImageChange}
                                style={{ display: 'none' }}
                            />
                        </Form.Group>

                        <Form.Group>
                            <Form.Check
                                type="checkbox"
                                label="الخدمة متاحة"
                                checked={currentService.isActive}
                                onChange={(e) => setCurrentService({ ...currentService, isActive: e.target.checked })}
                            />
                        </Form.Group>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button
                            variant="secondary"
                            onClick={() => setShowModal(false)}
                            style={{ borderRadius: '10px' }}
                        >
                            إلغاء
                        </Button>
                        <Button
                            className="border-0"
                            type="submit"
                            style={{ background: 'var(--bg-gradient-primary)', borderRadius: '10px' }}
                        >
                            {isEditing ? 'حفظ التغييرات' : 'إضافة الخدمة'}
                        </Button>
                    </Modal.Footer>
                </Form>
            </Modal>
        </div>
    );
};

export default ServicesManagement;
