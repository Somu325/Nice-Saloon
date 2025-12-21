import { useState, useEffect } from 'react';
import './Header.css';
import Button from './Button';

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        const handleKeyDown = (e) => {
            // Close mobile menu with Escape key
            if (e.key === 'Escape' && isMobileMenuOpen) {
                setIsMobileMenuOpen(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [isMobileMenuOpen]);

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setIsMobileMenuOpen(false);
        }
    };

    const navLinks = [
        { id: 'home', label: 'Home' },
        { id: 'services', label: 'Services' },
        { id: 'gallery', label: 'Gallery' },
        { id: 'about', label: 'About' },
        { id: 'booking', label: 'Book Now' },
        { id: 'contact', label: 'Contact' }
    ];

    return (
        <header className={`header ${isScrolled ? 'header-scrolled' : ''}`}>
            <div className="container">
                <div className="header-content">
                    {/* Logo */}
                    <div
                        className="header-logo"
                        onClick={() => scrollToSection('home')}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                scrollToSection('home');
                            }
                        }}
                        tabIndex={0}
                        role="button"
                        aria-label="Go to home section"
                    >
                        <div className="logo-icon">N</div>
                        <div className="logo-text">
                            <span className="logo-name">Nice Saloon</span>
                            <span className="logo-tagline">Tanuku, West Godavari</span>
                        </div>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="header-nav">
                        {navLinks.map((link) => (
                            <button
                                key={link.id}
                                className="nav-link"
                                onClick={() => scrollToSection(link.id)}
                            >
                                {link.label}
                            </button>
                        ))}
                    </nav>

                    {/* CTA Button */}
                    <div className="header-cta">
                        <Button
                            variant="accent"
                            size="medium"
                            onClick={() => scrollToSection('booking')}
                            className="btn-pulse"
                        >
                            Book Appointment
                        </Button>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className={`mobile-menu-toggle ${isMobileMenuOpen ? 'active' : ''}`}
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={isMobileMenuOpen}
                        aria-controls="mobile-menu"
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </div>
            </div>

            <div
                id="mobile-menu"
                className={`mobile-menu ${isMobileMenuOpen ? 'mobile-menu-open active' : ''}`}
                role="navigation"
                aria-label="Mobile navigation"
            >
                <div className="mobile-menu-content">
                    <button
                        className="mobile-menu-close"
                        onClick={() => setIsMobileMenuOpen(false)}
                        aria-label="Close menu"
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>
                    <nav className="mobile-nav">
                        {navLinks.map((link, index) => (
                            <button
                                key={link.id}
                                className="mobile-nav-link"
                                onClick={() => scrollToSection(link.id)}
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                {link.label}
                            </button>
                        ))}
                    </nav>
                    <div className="mobile-menu-footer">
                        <p>Tanuku, West Godavari</p>
                        <p>+91 XXXXX XXXXX</p>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
