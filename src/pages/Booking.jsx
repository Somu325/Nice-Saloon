import { useState, useEffect } from 'react';
import './Booking.css';
import Button from '../components/Button';
import { serviceCategories, OPENING_HOURS } from '../data/servicesData';

const Booking = () => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        service: '',
        price: '',
        date: '',
        name: '',
        phone: ''
    });
    const [errors, setErrors] = useState({});

    // Scroll to booking section when step changes
    useEffect(() => {
        const bookingElement = document.getElementById('booking');
        if (bookingElement) {
            bookingElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }, [step]);

    // Flatten all services for the dropdown
    const allServices = serviceCategories.flatMap(category =>
        category.services.map(service => ({
            name: service.name,
            price: service.price,
            category: category.category
        }))
    );

    const handleInputChange = (field, value) => {
        setFormData({ ...formData, [field]: value });
        if (errors[field]) {
            setErrors({ ...errors, [field]: '' });
        }
    };

    const handleServiceChange = (serviceName) => {
        const selectedService = allServices.find(s => s.name === serviceName);
        setFormData({
            ...formData,
            service: serviceName,
            price: selectedService ? selectedService.price : ''
        });
        if (errors.service) {
            setErrors({ ...errors, service: '' });
        }
    };

    const validateStep = () => {
        const newErrors = {};

        if (step === 1 && !formData.service) {
            newErrors.service = 'Please select a service';
        }

        if (step === 2) {
            if (!formData.date) newErrors.date = 'Please select a date';
        }

        if (step === 3) {
            if (!formData.name) newErrors.name = 'Name is required';
            if (!formData.phone) newErrors.phone = 'Phone is required';
            else if (!/^\d{10}$/.test(formData.phone)) newErrors.phone = 'Phone must be 10 digits';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const nextStep = () => {
        if (validateStep()) {
            setStep(step + 1);
        }
    };

    const prevStep = () => {
        setStep(step - 1);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validateStep()) {
            // Format the WhatsApp message
            const message = `*New Booking Request*%0A%0A` +
                `*Name:* ${formData.name}%0A` +
                `*Phone:* ${formData.phone}%0A` +
                `*Service:* ${formData.service}%0A` +
                `*Price:* ${formData.price}%0A` +
                `*Date:* ${new Date(formData.date).toLocaleDateString('en-IN', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                })}`;

            // WhatsApp number
            const whatsappNumber = '917997924770';

            // Open WhatsApp with pre-filled message
            window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');

            // Reset form after a short delay
            setTimeout(() => {
                setStep(1);
                setFormData({
                    service: '',
                    price: '',
                    date: '',
                    name: '',
                    phone: ''
                });
            }, 1000);
        }
    };

    const getTodayDate = () => {
        const today = new Date();
        return today.toISOString().split('T')[0];
    };

    return (
        <div id="booking" className="booking-page">
            {/* Header */}
            <section className="booking-header">
                <div className="container">
                    <h1 className="page-title animate-fade-in-down">Book Appointment</h1>
                    <p className="page-subtitle animate-fade-in-up">
                        Reserve your spot in just a few simple steps
                    </p>
                    <div className="opening-hours-banner">
                        <span className="hours-icon">🕐</span>
                        <span className="hours-text">Open Daily: {OPENING_HOURS.open} - {OPENING_HOURS.close}</span>
                    </div>
                </div>
            </section>

            {/* Booking Form */}
            <section className="booking-content section">
                <div className="container">
                    <div className="booking-wrapper">
                        {/* Progress Indicator */}
                        <div className="progress-indicator">
                            <div className={`progress-step ${step >= 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}`}>
                                <div className="step-number">1</div>
                                <div className="step-label">Service</div>
                            </div>
                            <div className="progress-line"></div>
                            <div className={`progress-step ${step >= 2 ? 'active' : ''} ${step > 2 ? 'completed' : ''}`}>
                                <div className="step-number">2</div>
                                <div className="step-label">Date</div>
                            </div>
                            <div className="progress-line"></div>
                            <div className={`progress-step ${step >= 3 ? 'active' : ''} ${step > 3 ? 'completed' : ''}`}>
                                <div className="step-number">3</div>
                                <div className="step-label">Details</div>
                            </div>
                        </div>

                        {/* Form Steps */}
                        <form className="booking-form" onSubmit={handleSubmit}>
                            {/* Step 1: Service Selection */}
                            {step === 1 && (
                                <div className="form-step animate-fade-in">
                                    <h2>Select a Service</h2>
                                    <div className="service-selection">
                                        {allServices.map((service, index) => (
                                            <div
                                                key={index}
                                                className={`service-option ${formData.service === service.name ? 'selected' : ''}`}
                                                onClick={() => handleServiceChange(service.name)}
                                            >
                                                <span className="service-check">✓</span>
                                                <div className="service-info">
                                                    <span className="service-name">{service.name}</span>
                                                    <span className="service-price">{service.price}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    {errors.service && <div className="error-message">{errors.service}</div>}
                                    <div className="form-actions">
                                        <Button variant="primary" size="large" onClick={nextStep} type="button">
                                            Next Step
                                        </Button>
                                    </div>
                                </div>
                            )}

                            {/* Step 2: Date Selection */}
                            {step === 2 && (
                                <div className="form-step animate-fade-in">
                                    <h2>Choose Date</h2>
                                    <div className="datetime-selection">
                                        <div className="form-group">
                                            <label>Select Date</label>
                                            <input
                                                type="date"
                                                className="form-input"
                                                value={formData.date}
                                                min={getTodayDate()}
                                                onChange={(e) => handleInputChange('date', e.target.value)}
                                            />
                                            {errors.date && <div className="error-message">{errors.date}</div>}
                                        </div>
                                        <div className="info-box">
                                            <p>📅 We're open daily from {OPENING_HOURS.open} to {OPENING_HOURS.close}</p>
                                            <p>💬 After booking, we'll confirm your exact time via WhatsApp</p>
                                        </div>
                                    </div>
                                    <div className="form-actions">
                                        <Button variant="outline" size="large" onClick={prevStep} type="button">
                                            Back
                                        </Button>
                                        <Button variant="primary" size="large" onClick={nextStep} type="button">
                                            Next Step
                                        </Button>
                                    </div>
                                </div>
                            )}

                            {/* Step 3: Personal Details */}
                            {step === 3 && (
                                <div className="form-step animate-fade-in">
                                    <h2>Your Details</h2>
                                    <div className="personal-details">
                                        <div className="form-group">
                                            <label>Full Name</label>
                                            <input
                                                type="text"
                                                className={`form-input ${errors.name ? 'error' : ''}`}
                                                placeholder="Enter your name"
                                                value={formData.name}
                                                onChange={(e) => handleInputChange('name', e.target.value)}
                                            />
                                            {errors.name && <div className="error-message">{errors.name}</div>}
                                        </div>
                                        <div className="form-group">
                                            <label>Phone Number</label>
                                            <input
                                                type="tel"
                                                className={`form-input ${errors.phone ? 'error' : ''}`}
                                                placeholder="10-digit mobile number"
                                                value={formData.phone}
                                                onChange={(e) => handleInputChange('phone', e.target.value)}
                                            />
                                            {errors.phone && <div className="error-message">{errors.phone}</div>}
                                        </div>
                                        <div className="booking-summary">
                                            <h3>Booking Summary</h3>
                                            <div className="summary-item">
                                                <span>Service:</span>
                                                <strong>{formData.service}</strong>
                                            </div>
                                            <div className="summary-item">
                                                <span>Price:</span>
                                                <strong>{formData.price}</strong>
                                            </div>
                                            <div className="summary-item">
                                                <span>Date:</span>
                                                <strong>{formData.date ? new Date(formData.date).toLocaleDateString('en-IN', {
                                                    weekday: 'long',
                                                    year: 'numeric',
                                                    month: 'long',
                                                    day: 'numeric'
                                                }) : 'Not selected'}</strong>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="form-actions">
                                        <Button variant="outline" size="large" onClick={prevStep} type="button">
                                            Back
                                        </Button>
                                        <Button variant="accent" size="large" type="submit" className="btn-pulse">
                                            Send to WhatsApp
                                        </Button>
                                    </div>
                                </div>
                            )}
                        </form>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Booking;
