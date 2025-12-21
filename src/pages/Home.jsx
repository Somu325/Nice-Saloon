import { useState, useEffect } from 'react';
import './Home.css';
import Button from '../components/Button';
import salonBg from '../assets/ChatGPT Image Dec 21, 2025, 08_17_55 PM.png';

const Home = () => {
    const [currentTestimonial, setCurrentTestimonial] = useState(0);
    const [scrollProgress, setScrollProgress] = useState(0);

    const testimonials = [
        {
            name: 'Priya Sharma',
            text: 'Exceptional service and attention to detail. The team transformed my look completely!',
            rating: 5
        },
        {
            name: 'Rahul Verma',
            text: 'Best salon experience in West Godavari. Professional, clean, and absolutely worth it.',
            rating: 5
        },
        {
            name: 'Sneha Reddy',
            text: 'The spa treatments are divine. I leave feeling refreshed every single time.',
            rating: 5
        }
    ];

    // Scroll progress tracking
    useEffect(() => {
        const handleScroll = () => {
            const windowHeight = window.innerHeight;
            const documentHeight = document.documentElement.scrollHeight - windowHeight;
            const scrolled = window.scrollY;
            const progress = (scrolled / documentHeight) * 100;
            setScrollProgress(progress);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Testimonial auto-rotation
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [testimonials.length]);

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div id="home" className="home page-reveal">
            {/* Scroll Progress Bar */}
            <div
                className="scroll-progress-bar"
                style={{ width: `${scrollProgress}%` }}
            />

            {/* Hero Section */}
            <section className="hero-modern">
                <div className="hero-image-container">
                    <div className="hero-image-placeholder" style={{ backgroundImage: `url(${salonBg})` }}></div>
                    <div className="hero-overlay"></div>
                </div>
                <div className="hero-content-modern">
                    <div className="container">
                        <div className="hero-text-modern">
                            <span className="hero-label">Tanuku, West Godavari</span>
                            <h1 className="hero-title-modern">
                                Nice Saloon
                            </h1>
                            <p className="hero-subtitle-modern">
                                Where elegance meets expertise. Experience premium grooming and styling
                                in West Godavari's most sophisticated salon.
                            </p>
                            <div className="hero-actions">
                                <Button
                                    variant="primary"
                                    size="large"
                                    onClick={() => scrollToSection('booking')}
                                    className="magnetic-btn"
                                >
                                    Book Appointment
                                </Button>
                                <Button
                                    variant="outline"
                                    size="large"
                                    onClick={() => scrollToSection('services')}
                                >
                                    Explore Services
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            {/* CTA Section */}
            <section className="cta-modern">
                <div className="cta-image-placeholder"></div>
                <div className="cta-overlay"></div>
                <div className="container">
                    <div className="cta-content-modern">
                        <h2>Ready to Transform Your Look?</h2>
                        <p>Book your appointment today and experience the Nice difference</p>
                        <Button
                            variant="primary"
                            size="large"
                            onClick={() => scrollToSection('booking')}
                            className="magnetic-btn"
                        >
                            Book Now
                        </Button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
