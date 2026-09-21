import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Button, Spinner } from 'react-bootstrap';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from '../api/axios';
import { useAuth } from '../hooks/useAuth';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import {
    format, addMonths, subMonths, startOfMonth, endOfMonth,
    startOfWeek, endOfWeek, isSameMonth, isSameDay, addDays,
    isBefore, startOfToday, parseISO
} from 'date-fns';
import { enUS, ar } from 'date-fns/locale';

const Booking = () => {
    const { t, i18n } = useTranslation();
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();

    const [services, setServices] = useState([]);
    const [selectedService, setSelectedService] = useState(id || '');
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [availableSlots, setAvailableSlots] = useState([]);
    const [selectedSlot, setSelectedSlot] = useState('');
    const [loadingServices, setLoadingServices] = useState(true);
    const [loadingSlots, setLoadingSlots] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [showDetails, setShowDetails] = useState(false);

    const locale = i18n.language === 'ar' ? ar : enUS;

    useEffect(() => {
        fetchServices();
        // eslint-disable-next-line
    }, []);

    useEffect(() => {
        if (selectedService && selectedDate) {
            fetchAvailableSlots();
        }
        // eslint-disable-next-line
    }, [selectedService, selectedDate]);

    const fetchServices = async () => {
        try {
            const response = await axios.get('/services');
            setServices(response.data.services.filter(s => s.isActive));
            if (!id && response.data.services.length > 0) {
                setSelectedService(response.data.services[0]._id);
            }
        } catch (error) {
            console.error('Error fetching services:', error);
            toast.error(t('booking_page.messages.fetch_services_error', 'Failed to fetch services.'));
        } finally {
            setLoadingServices(false);
        }
    };

    const fetchAvailableSlots = async () => {
        setLoadingSlots(true);
        try {
            const formattedDate = format(selectedDate, 'yyyy-MM-dd');
            const response = await axios.get('/bookings/available-slots', {
                params: {
                    serviceId: selectedService,
                    date: formattedDate
                }
            });
            setAvailableSlots(response.data.availableSlots);
            setSelectedSlot('');
        } catch (error) {
            console.error('Error fetching slots:', error);
            setAvailableSlots([]);
        } finally {
            setLoadingSlots(false);
        }
    };

    const handleNextClick = async () => {
        if (!user) {
            toast.info(t('booking_page.messages.login_first', 'Please log in to complete booking.'));
            navigate('/login');
            return;
        }

        setSubmitting(true);
        try {
            const bookingData = {
                serviceId: selectedService,
                date: format(selectedDate, 'yyyy-MM-dd'),
                timeSlot: selectedSlot
            };

            await axios.post('/bookings', bookingData);
            toast.success(t('booking_page.messages.success', 'Booking successful!'));
            navigate('/profile');
        } catch (error) {
            console.error('Booking error:', error);
            const errorMsg = error.response?.data?.message || t('booking_page.messages.error', 'Failed to submit booking.');
            toast.error(errorMsg);
        } finally {
            setSubmitting(false);
        }
    };

    const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
    const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));
    const onDateClick = (day) => {
        if (!isBefore(day, startOfToday())) {
            setSelectedDate(day);
        }
    };

    const renderHeader = () => {
        return (
            <div className="d-flex justify-content-between align-items-center mb-3">
                <span style={{ cursor: 'pointer', padding: '0 10px', fontSize: '1.2rem', color: '#555' }} onClick={prevMonth}>
                    &#8249;
                </span>
                <span className="fw-medium" style={{ fontSize: '1.05rem', color: '#333' }}>
                    {format(currentMonth, 'MMMM yyyy', { locale })}
                </span>
                <span style={{ cursor: 'pointer', padding: '0 10px', fontSize: '1.2rem', color: '#555' }} onClick={nextMonth}>
                    &#8250;
                </span>
            </div>
        );
    };

    const renderDays = () => {
        const days = [];
        const startDate = startOfWeek(currentMonth, { weekStartsOn: 0 }); // Sunday start
        for (let i = 0; i < 7; i++) {
            days.push(
                <div key={i} className="text-center font-weight-normal text-muted" style={{ width: 'calc(100% / 7)', fontSize: '0.85rem' }}>
                    {format(addDays(startDate, i), 'EEE', { locale })}
                </div>
            );
        }
        return <div className="d-flex w-100 mb-2">{days}</div>;
    };

    const renderCells = () => {
        const monthStart = startOfMonth(currentMonth);
        const monthEnd = endOfMonth(monthStart);
        const startDate = startOfWeek(monthStart, { weekStartsOn: 0 });
        const endDate = endOfWeek(monthEnd, { weekStartsOn: 0 });
        const dateFormat = 'd';
        const rows = [];
        let days = [];
        let day = startDate;
        let formattedDate = '';
        while (day <= endDate) {
            for (let i = 0; i < 7; i++) {
                formattedDate = format(day, dateFormat);
                const cloneDay = day;
                const isDisabled = isBefore(day, startOfToday());
                const isSelected = isSameDay(day, selectedDate);
                const isCurrentMonth = isSameMonth(day, monthStart);

                let bgColor = 'transparent';
                let color = '#333';
                if (!isCurrentMonth) {
                    color = '#ccc';
                } else if (isDisabled) {
                    color = '#ccc';
                }
                if (isSelected && !isDisabled) {
                    bgColor = 'var(--primary-blue)';
                    color = '#fff';
                }

                days.push(
                    <div
                        key={day}
                        className="d-flex justify-content-center align-items-center"
                        style={{
                            width: 'calc(100% / 7)',
                            height: '40px',
                            cursor: isDisabled ? 'default' : 'pointer'
                        }}
                        onClick={() => !isDisabled ? onDateClick(cloneDay) : null}
                    >
                        <div style={{
                            width: '32px',
                            height: '32px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            backgroundColor: bgColor,
                            color: color,
                            borderRadius: '3px',
                            transition: 'all 0.2s'
                        }}>
                            <span style={{ fontSize: '0.9rem' }}>{formattedDate}</span>
                        </div>
                    </div>
                );
                day = addDays(day, 1);
            }
            rows.push(
                <div className="d-flex w-100 mb-1" key={day}>
                    {days}
                </div>
            );
            days = [];
        }
        return <div>{rows}</div>;
    };

    const serviceData = services.find(s => s._id === selectedService);

    if (loadingServices) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ height: '60vh' }}>
                <Spinner animation="border" variant="secondary" />
            </div>
        );
    }

    return (
        <div style={{ backgroundColor: '#fff', minHeight: '100vh', padding: '3rem 0' }}>
            <Container>
                {/* Top Nav */}
                <div className="mb-4">
                    <Link to="/services" className="text-decoration-none text-muted" style={{ fontSize: '0.9rem' }}>
                        &lt; Back
                    </Link>
                </div>

                {/* Headers */}
                <div className="mb-5">
                    <h1 className="fw-normal text-dark mb-3" style={{ fontSize: '2.2rem' }}>
                        {t('booking_page.title', 'Schedule your service')}
                    </h1>
                    <p className="text-muted" style={{ fontSize: '1rem' }}>
                        {t('booking_page.subtitle', 'Check out our availability and book the date and time that works for you')}
                    </p>
                </div>

                <Row>
                    {/* Left Column: Calendar & Availability */}
                    <Col lg={8} className="mb-5 pe-lg-5">
                        <div className="d-flex justify-content-between align-items-end mb-3">
                            <h4 className="fw-normal mb-0" style={{ fontSize: '1.2rem', color: '#333' }}>
                                {t('booking_page.form.select_date_title', 'Select a Date and Time')}
                            </h4>
                            <span className="text-muted" style={{ fontSize: '0.8rem' }}>
                                {t('booking_page.timezone', 'Time zone: Eastern European Standard Time (GMT+2)')} &#8964;
                            </span>
                        </div>
                        <hr style={{ borderColor: '#ddd', margin: '0 0 2rem 0', opacity: 1 }} />

                        <Row>
                            {/* Calendar Grid */}
                            <Col md={6} className="mb-4 mb-md-0 pe-md-4">
                                <div>
                                    {renderHeader()}
                                    {renderDays()}
                                    {renderCells()}
                                </div>
                            </Col>

                            {/* Time Slots */}
                            <Col md={6} className="ps-md-4">
                                <h6 className="fw-normal mb-3" style={{ color: '#333', fontSize: '1rem' }}>
                                    {t('booking_page.availability_for', 'Availability for')} {format(selectedDate, 'EEEE, MMMM d', { locale })}
                                </h6>

                                {loadingSlots ? (
                                    <div className="py-3 text-center"><Spinner animation="border" size="sm" variant="secondary" /></div>
                                ) : availableSlots.length === 0 ? (
                                    <div className="mb-4">
                                        <p className="text-muted mb-3" style={{ fontSize: '0.95rem' }}>
                                            {t('booking_page.messages.no_slots', 'No availability')}
                                        </p>
                                        <Button
                                            variant="secondary"
                                            className="w-100 border-0 rounded-0 py-2"
                                            style={{ backgroundColor: 'var(--primary-blue)', fontSize: '0.95rem' }}
                                            onClick={() => {
                                                const nextDay = addDays(selectedDate, 1);
                                                setSelectedDate(nextDay);
                                                if (!isSameMonth(nextDay, currentMonth)) {
                                                    setCurrentMonth(nextDay);
                                                }
                                            }}
                                        >
                                            {t('booking_page.check_next', 'Check Next Availability')}
                                        </Button>
                                    </div>
                                ) : (
                                    <div className="d-flex flex-column gap-2" style={{ maxHeight: '300px', overflowY: 'auto', paddingRight: '5px' }}>
                                        {availableSlots.map(slot => (
                                            <Button
                                                key={slot}
                                                variant="outline-secondary"
                                                className="w-100 rounded-0 text-start px-3 py-2"
                                                style={{
                                                    borderColor: selectedSlot === slot ? 'var(--primary-blue)' : '#ddd',
                                                    backgroundColor: selectedSlot === slot ? 'var(--primary-blue)' : 'transparent',
                                                    color: selectedSlot === slot ? '#fff' : '#333',
                                                    fontSize: '0.95rem'
                                                }}
                                                onClick={() => setSelectedSlot(slot)}
                                            >
                                                {slot}
                                            </Button>
                                        ))}
                                    </div>
                                )}
                            </Col>
                        </Row>
                    </Col>

                    {/* Right Column: Service Details */}
                    <Col lg={4}>
                        <h4 className="fw-normal mb-3" style={{ fontSize: '1.2rem', color: '#333' }}>
                            {t('booking_page.summary.service_details', 'Service Details')}
                        </h4>
                        <hr style={{ borderColor: '#ddd', margin: '0 0 1.5rem 0', opacity: 1 }} />

                        <div className="mb-4">
                            <h5 className="fw-normal mb-3" style={{ color: '#333', fontSize: '1.05rem' }}>
                                {serviceData?.name || t('booking_page.summary.select_service', 'Select a service')}
                            </h5>

                            {serviceData && (
                                <div>
                                    <div
                                        className="d-flex justify-content-between align-items-center text-muted"
                                        style={{ cursor: 'pointer', fontSize: '0.9rem' }}
                                        onClick={() => setShowDetails(!showDetails)}
                                    >
                                        <span>{t('booking_page.more_details', 'More details')}</span>
                                        <span>{showDetails ? 'ᐱ' : 'ᐯ'}</span>
                                    </div>

                                    {showDetails && (
                                        <div className="mt-3 text-muted" style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>
                                            <p>{serviceData.description}</p>
                                            <p className="mb-1"><strong>{t('booking_page.summary.duration')}:</strong> {serviceData.duration} {t('booking_page.summary.minutes', 'minutes')}</p>
                                            <p className="mb-0"><strong>{t('booking_page.summary.price')}:</strong> {serviceData.price} {t('booking_page.summary.currency', 'EGP')}</p>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        <Button
                            className="w-100 border-0 rounded-0 py-2 mb-3 mt-4"
                            style={{
                                backgroundColor: (!selectedSlot || submitting) ? '#8b8b8b' : 'transparent',
                                background: (!selectedSlot || submitting) ? '#8b8b8b' : 'var(--bg-gradient-primary)',
                                color: '#fff',
                                opacity: (!selectedSlot) ? 0.7 : 1,
                                fontSize: '1rem'
                            }}
                            disabled={!selectedSlot || submitting}
                            onClick={handleNextClick}
                        >
                            {submitting ? <Spinner animation="border" size="sm" /> : t('booking_page.next', 'Next')}
                        </Button>

                        {!user && (
                            <p className="text-muted text-center" style={{ fontSize: '0.9rem' }}>
                                {t('booking_page.already_member', 'Already a member?')} <Link to="/login" className="text-dark text-decoration-underline">{t('booking_page.login', 'Log in')}</Link>
                            </p>
                        )}
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default Booking;
