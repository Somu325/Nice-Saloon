import './About.css';
import Card from '../components/Card';

const About = () => {
    const team = [
        { name: 'Adi Narayana', role: 'Senior Stylist', experience: '30+ years' },
        { name: 'Ganapathi', role: 'Senior Stylist', experience: '30 years' },
        { name: 'Suresh', role: 'Senior Stylist', experience: '15 years' },
        { name: 'Rohit', role: ' Spa Specialist', experience: '10 years' },
        { name: 'Somesh', role: 'Spa Specialist', experience: '5+ years' },
    ];

    const values = [
        { icon: '🎯', title: 'Excellence', description: 'We strive for perfection in every service' },
        { icon: '💎', title: 'Quality', description: 'Only premium products and techniques' },
        { icon: '🤝', title: 'Trust', description: 'Building lasting relationships with clients' },
        { icon: '🌟', title: 'Innovation', description: 'Staying ahead with latest trends' }
    ];

    return (
        <div id="about" className="about-page">
            {/* Header */}
            <section className="about-header">
                <div className="container">
                    <h1 className="page-title animate-fade-in-down">About Nice Saloon</h1>
                    <p className="page-subtitle animate-fade-in-up">
                        Your trusted partner in beauty and grooming since 2004
                    </p>
                </div>
            </section>

            {/* Our Story */}
            <section className="our-story section">
                <div className="container">
                    <div className="story-content">
                        <div className="story-image animate-slide-in-left">
                            <div className="story-placeholder">
                                <span className="placeholder-icon">🏢</span>
                            </div>
                        </div>
                        <div className="story-text animate-slide-in-right">
                            <h2>Our Story</h2>
                            <p>
                                Founded in 2004, Nice Saloon began with a simple vision: to create
                                a space where everyone could experience world-class beauty and grooming services
                                in a welcoming, luxurious environment.
                            </p>
                            <p>
                                What started as a small salon in Tanuku has grown into one of West Godavari's
                                most trusted names in beauty and wellness. Our success is built on our commitment
                                to excellence, our talented team, and most importantly, the trust our clients
                                place in us.
                            </p>
                            <p>
                                Today, we continue to evolve, incorporating the latest techniques and trends
                                while maintaining the personal touch that has always defined our service.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Values */}
            <section className="our-values section">
                <div className="container">
                    <h2 className="section-title">Our Values</h2>
                    <div className="values-grid">
                        {values.map((value, index) => (
                            <Card
                                key={index}
                                hoverable
                                className="value-card animate-fade-in-up"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className="value-icon">{value.icon}</div>
                                <h3>{value.title}</h3>
                                <p>{value.description}</p>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Our Team */}
            <section className="our-team section">
                <div className="container">
                    <h2 className="section-title">Meet Our Team</h2>
                    <div className="team-grid">
                        {team.map((member, index) => (
                            <div
                                key={index}
                                className="team-member animate-scale-in"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className="member-photo">
                                    <div className="photo-placeholder">
                                        <span className="placeholder-icon">👤</span>
                                    </div>
                                </div>
                                <div className="member-info">
                                    <h3 className="member-name">{member.name}</h3>
                                    <p className="member-role">{member.role}</p>
                                    <p className="member-experience">{member.experience}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
