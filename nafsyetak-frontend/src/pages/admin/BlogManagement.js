import React, { useState, useEffect } from 'react';
import { Table, Button, Badge, Spinner, Modal, Form, Alert } from 'react-bootstrap';
import axios from '../../api/axios';
import { toast } from 'react-toastify';

const BlogManagement = () => {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [currentArticle, setCurrentArticle] = useState({
        title: '',
        excerpt: '',
        content: '',
        category: 'general',
        newCategory: '', // For custom category input
        status: 'published',
        tags: ''
    });

    useEffect(() => {
        fetchArticles();
    }, []);

    const fetchArticles = async () => {
        try {
            const response = await axios.get('/articles?includeUnpublished=true');
            setArticles(response.data.articles);
        } catch (error) {
            console.error('Error fetching articles:', error);
            toast.error('فشل تحميل المقالات');
        } finally {
            setLoading(false);
        }
    };

    const handleAddNew = () => {
        setCurrentArticle({
            title: '',
            excerpt: '',
            content: '',
            category: 'general',
            newCategory: '',
            status: 'published',
            tags: ''
        });
        setIsEditing(false);
        setShowModal(true);
    };

    const handleEdit = (article) => {
        setCurrentArticle({
            ...article,
            status: article.published ? 'published' : 'draft',
            tags: article.tags ? article.tags.join(', ') : '',
            newCategory: ''
        });
        setIsEditing(true);
        setShowModal(true);
    };

    const handleDelete = async (articleId) => {
        if (!window.confirm('هل أنت متأكد من حذف هذا المقال؟')) return;

        try {
            await axios.delete(`/articles/${articleId}`);
            toast.success('تم حذف المقال بنجاح');
            fetchArticles();
        } catch (error) {
            console.error('Error deleting article:', error);
            toast.error(error.response?.data?.message || 'فشل حذف المقال');
        }
    };

    const generateSlug = (title) => {
        return title
            .toLowerCase()
            .trim()
            .replace(/[^\u0600-\u06FFa-z0-9\s-]/g, '')
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-')
            .replace(/^-+|-+$/g, '');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const slug = isEditing && currentArticle.slug
            ? currentArticle.slug
            : generateSlug(currentArticle.title);

        const articleData = {
            title: currentArticle.title,
            excerpt: currentArticle.excerpt,
            content: currentArticle.content,
            category: currentArticle.category === 'other' ? currentArticle.newCategory : currentArticle.category,
            slug,
            published: currentArticle.status === 'published',
            tags: currentArticle.tags.split(',').map(t => t.trim()).filter(t => t)
        };

        try {
            if (isEditing) {
                await axios.patch(`/articles/${currentArticle._id}`, articleData);
                toast.success('تم تحديث المقال بنجاح');
            } else {
                await axios.post('/articles', articleData);
                toast.success('تمت إضافة المقال بنجاح');
            }
            setShowModal(false);
            fetchArticles();
        } catch (error) {
            console.error('Error saving article:', error);
            toast.error(error.response?.data?.message || 'فشل حفظ المقال');
        }
    };

    const categoryNames = {
        general: 'عام',
        depression: 'الاكتئاب',
        anxiety: 'القلق',
        relationships: 'العلاقات',
        'self-care': 'العناية بالذات',
        therapy: 'العلاج النفسي'
    };

    if (loading) {
        return (
            <div className="text-center py-5">
                <Spinner animation="border" />
                <p className="mt-3">جاري تحميل المقالات...</p>
            </div>
        );
    }

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="fw-bold mb-0">إدارة المدونة</h2>
                <Button
                    className="border-0 px-4"
                    onClick={handleAddNew}
                    style={{ background: 'var(--bg-gradient-primary)', borderRadius: '10px' }}
                >
                    + إضافة مقال جديد
                </Button>
            </div>

            {articles.length === 0 ? (
                <Alert variant="info">لا توجد مقالات</Alert>
            ) : (
                <div className="table-responsive">
                    <Table striped hover className="bg-white">
                        <thead>
                            <tr>
                                <th>العنوان</th>
                                <th>الفئة</th>
                                <th>الحالة</th>
                                <th>التاريخ</th>
                                <th>الإجراءات</th>
                            </tr>
                        </thead>
                        <tbody>
                            {articles.map(article => (
                                <tr key={article._id}>
                                    <td>{article.title}</td>
                                    <td>{categoryNames[article.category] || article.category}</td>
                                    <td>
                                        <Badge bg={article.published ? 'success' : 'warning'}>
                                            {article.published ? 'منشور' : 'مسودة'}
                                        </Badge>
                                    </td>
                                    <td>{new Date(article.createdAt).toLocaleDateString('ar-EG')}</td>
                                    <td>
                                        <Button
                                            variant="outline-primary"
                                            size="sm"
                                            className="me-2"
                                            onClick={() => handleEdit(article)}
                                        >
                                            تعديل
                                        </Button>
                                        <Button
                                            variant="outline-danger"
                                            size="sm"
                                            onClick={() => handleDelete(article._id)}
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

            <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
                <Modal.Header closeButton>
                    <Modal.Title>{isEditing ? 'تعديل المقال' : 'إضافة مقال جديد'}</Modal.Title>
                </Modal.Header>
                <Form onSubmit={handleSubmit}>
                    <Modal.Body>
                        <Form.Group className="mb-3">
                            <Form.Label>العنوان *</Form.Label>
                            <Form.Control
                                type="text"
                                value={currentArticle.title}
                                onChange={(e) => setCurrentArticle({ ...currentArticle, title: e.target.value })}
                                required
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>الملخص *</Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={2}
                                value={currentArticle.excerpt}
                                onChange={(e) => setCurrentArticle({ ...currentArticle, excerpt: e.target.value })}
                                required
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>المحتوى *</Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={10}
                                value={currentArticle.content}
                                onChange={(e) => setCurrentArticle({ ...currentArticle, content: e.target.value })}
                                required
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>الفئة *</Form.Label>
                            <Form.Select
                                value={currentArticle.category}
                                onChange={(e) => setCurrentArticle({ ...currentArticle, category: e.target.value })}
                                required
                            >
                                <option value="general">عام</option>
                                <option value="depression">الاكتئاب</option>
                                <option value="anxiety">القلق</option>
                                <option value="relationships">العلاقات</option>
                                <option value="self-care">العناية بالذات</option>
                                <option value="therapy">العلاج النفسي</option>
                                <option value="other">-- فئة أخرى --</option>
                            </Form.Select>
                        </Form.Group>

                        {currentArticle.category === 'other' && (
                            <Form.Group className="mb-3">
                                <Form.Label>اسم الفئة الجديدة *</Form.Label>
                                <Form.Control
                                    type="text"
                                    value={currentArticle.newCategory}
                                    onChange={(e) => setCurrentArticle({ ...currentArticle, newCategory: e.target.value })}
                                    required
                                    placeholder="مثال: الصحة البدنية"
                                />
                            </Form.Group>
                        )}

                        <Form.Group className="mb-3">
                            <Form.Label>الوسوم (مفصولة بفواصل)</Form.Label>
                            <Form.Control
                                type="text"
                                value={currentArticle.tags}
                                onChange={(e) => setCurrentArticle({ ...currentArticle, tags: e.target.value })}
                                placeholder="مثال: صحة نفسية, علاج, استرخاء"
                            />
                        </Form.Group>

                        <Form.Group>
                            <Form.Label>الحالة *</Form.Label>
                            <Form.Select
                                value={currentArticle.status}
                                onChange={(e) => setCurrentArticle({ ...currentArticle, status: e.target.value })}
                                required
                            >
                                <option value="draft">مسودة</option>
                                <option value="published">منشور</option>
                            </Form.Select>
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
                            {isEditing ? 'حفظ التغييرات' : 'نشر المقال'}
                        </Button>
                    </Modal.Footer>
                </Form>
            </Modal>
        </div>
    );
};

export default BlogManagement;
