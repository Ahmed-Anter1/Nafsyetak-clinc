import React, { useState, useEffect } from 'react';
import { Table, Button, Badge, Spinner, Modal, Form, Alert } from 'react-bootstrap';
import axios from '../../api/axios';
import { toast } from 'react-toastify';

const Users = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showEditModal, setShowEditModal] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);
    const [roleFilter, setRoleFilter] = useState('all');

    useEffect(() => {
        fetchUsers();
    }, [roleFilter]);

    const fetchUsers = async () => {
        try {
            const response = await axios.get(`/admin/users?role=${roleFilter}`);
            setUsers(response.data.users);
        } catch (error) {
            console.error('Error fetching users:', error);
            toast.error('فشل تحميل المستخدمين');
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteUser = async (userId) => {
        if (!window.confirm('هل أنت متأكد من حذف هذا المستخدم؟')) return;

        try {
            await axios.delete(`/admin/users/${userId}`);
            toast.success('تم حذف المستخدم بنجاح');
            fetchUsers();
        } catch (error) {
            console.error('Error deleting user:', error);
            toast.error(error.response?.data?.message || 'فشل حذف المستخدم');
        }
    };

    const handleEditUser = (user) => {
        setSelectedUser(user);
        setShowEditModal(true);
    };

    const handleUpdateUser = async (e) => {
        e.preventDefault();

        try {
            await axios.patch(`/admin/users/${selectedUser._id}`, {
                name: selectedUser.name,
                email: selectedUser.email,
                role: selectedUser.role
            });
            toast.success('تم تحديث المستخدم بنجاح');
            setShowEditModal(false);
            fetchUsers();
        } catch (error) {
            console.error('Error updating user:', error);
            toast.error(error.response?.data?.message || 'فشل تحديث المستخدم');
        }
    };

    if (loading) {
        return (
            <div className="text-center py-5">
                <Spinner animation="border" />
                <p className="mt-3">جاري تحميل المستخدمين...</p>
            </div>
        );
    }

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div className="d-flex align-items-center">
                    <h2 className="fw-bold mb-0 me-3">إدارة المستخدمين</h2>
                    <Form.Select
                        size="sm"
                        style={{ width: '150px' }}
                        value={roleFilter}
                        onChange={(e) => setRoleFilter(e.target.value)}
                        className="me-2"
                    >
                        <option value="all">الكل</option>
                        <option value="user">المستخدمون</option>
                        <option value="admin">المديرون</option>
                    </Form.Select>
                </div>
                <Badge
                    style={{ background: 'var(--bg-gradient-primary)', border: 'none', padding: '8px 15px', borderRadius: '20px' }}
                >
                    {users.length} شخص
                </Badge>
            </div>

            {users.length === 0 ? (
                <Alert variant="info">لا يوجد مستخدمون</Alert>
            ) : (
                <div className="table-responsive">
                    <Table striped hover className="bg-white">
                        <thead>
                            <tr>
                                <th>الاسم</th>
                                <th>البريد الإلكتروني</th>
                                <th>الهاتف</th>
                                <th>الدور</th>
                                <th>تاريخ التسجيل</th>
                                <th>الإجراءات</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map(user => (
                                <tr key={user._id}>
                                    <td>{user.name}</td>
                                    <td>{user.email}</td>
                                    <td>{user.phone || '-'}</td>
                                    <td>
                                        <Badge bg={user.role === 'admin' ? 'danger' : 'primary'}>
                                            {user.role === 'admin' ? 'مدير' : 'مستخدم'}
                                        </Badge>
                                    </td>
                                    <td>{new Date(user.createdAt).toLocaleDateString('ar-EG')}</td>
                                    <td>
                                        <Button
                                            variant="outline-primary"
                                            size="sm"
                                            className="me-2"
                                            onClick={() => handleEditUser(user)}
                                        >
                                            تعديل
                                        </Button>
                                        <Button
                                            variant="outline-danger"
                                            size="sm"
                                            onClick={() => handleDeleteUser(user._id)}
                                            disabled={user.role === 'admin'}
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

            {/* Edit User Modal */}
            <Modal show={showEditModal} onHide={() => setShowEditModal(false)} centered>
                <Modal.Header closeButton>
                    <Modal.Title>تعديل المستخدم</Modal.Title>
                </Modal.Header>
                <Form onSubmit={handleUpdateUser}>
                    <Modal.Body>
                        {selectedUser && (
                            <>
                                <Form.Group className="mb-3">
                                    <Form.Label>الاسم</Form.Label>
                                    <Form.Control
                                        type="text"
                                        value={selectedUser.name}
                                        onChange={(e) => setSelectedUser({ ...selectedUser, name: e.target.value })}
                                        required
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>البريد الإلكتروني</Form.Label>
                                    <Form.Control
                                        type="email"
                                        value={selectedUser.email}
                                        onChange={(e) => setSelectedUser({ ...selectedUser, email: e.target.value })}
                                        required
                                    />
                                </Form.Group>

                                <Form.Group>
                                    <Form.Label>الدور</Form.Label>
                                    <Form.Select
                                        value={selectedUser.role}
                                        onChange={(e) => setSelectedUser({ ...selectedUser, role: e.target.value })}
                                    >
                                        <option value="user">مستخدم</option>
                                        <option value="admin">مدير</option>
                                    </Form.Select>
                                </Form.Group>
                            </>
                        )}
                    </Modal.Body>
                    <Modal.Footer>
                        <Button
                            variant="secondary"
                            onClick={() => setShowEditModal(false)}
                            style={{ borderRadius: '10px' }}
                        >
                            إلغاء
                        </Button>
                        <Button
                            className="border-0"
                            type="submit"
                            style={{ background: 'var(--bg-gradient-primary)', borderRadius: '10px' }}
                        >
                            حفظ التغييرات
                        </Button>
                    </Modal.Footer>
                </Form>
            </Modal>
        </div>
    );
};

export default Users;
