import './Services.css';
import Card from '../components/Card';
import Button from '../components/Button';
import { serviceCategories } from '../data/servicesData';

const Services = () => {

    const scrollToBooking = () => {
        const element = document.getElementById('booking');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div id="services" className="services-page">
            {/* Header */}
            <section className="services-header">
                <div className="container">
                    <span className="number-label-elegant">SERVICES</span>
                    <h1 className="page-title animate-fade-in-down">Our Services</h1>
                    <div className="section-divider-elegant"></div>
                    <p className="page-subtitle animate-fade-in-up">
                        Discover our comprehensive range of premium salon and spa services
                    </p>
                </div>
            </section>

            {/* Services Grid */}
            <section className="services-content section">
                <div className="container">
                    {serviceCategories.map((category, catIndex) => (
                        <div key={catIndex} className="service-category">
                            <h2 className="category-title">{category.category}</h2>
                            <div className="services-grid">
                                {category.services.map((service, index) => (
                                    <Card
                                        key={index}
                                        hoverable
                                        className="service-item animate-fade-in-up hover-lift-premium"
                                        style={{ animationDelay: `${index * 0.1}s` }}
                                    >
                                        <div className="service-number">{String(index + 1).padStart(2, '0')}</div>
                                        <h3 className="service-name">{service.name}</h3>
                                        <div className="service-details">
                                            <span className="service-price">{service.price}</span>
                                        </div>
                                        <Button
                                            variant="primary"
                                            size="small"
                                            fullWidth
                                            onClick={scrollToBooking}
                                        >
                                            Book Now
                                        </Button>
                                    </Card>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="why-choose section">
                <div className="container">
                    <span className="number-label-elegant text-center" style={{ display: 'block', marginBottom: 'var(--spacing-md)' }}>WHY CHOOSE US</span>
                    <h2 className="section-title">Why Choose Nice?</h2>
                    <div className="section-divider-elegant"></div>
                    <div className="features-grid">
                        <div className="feature-item">
                            <div className="feature-number">01</div>
                            <h3>Expert Stylists</h3>
                            <p>Trained professionals with years of experience</p>
                        </div>
                        <div className="feature-item">
                            <div className="feature-number">02</div>
                            <h3>Premium Products</h3>
                            <p>Only the best quality products for your care</p>
                        </div>

                        <div className="feature-item">
                            <div className="feature-number">04</div>
                            <h3>Satisfaction Guaranteed</h3>
                            <p>Your happiness is our priority</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Services;
