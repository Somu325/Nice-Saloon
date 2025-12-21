import { useState } from 'react';
import './Gallery.css';

// Import gallery images
import img1 from '../assets/gallery/12637766[1].jpg';
import img2 from '../assets/gallery/AdobeStock_429563255-scaled[1].jpg';
import img3 from '../assets/gallery/Luxury-Ayurveda-Head-massage-4500LKR-1[1].png';
//import img4 from '../assets/gallery/Sharing+Shed+Hairdressers+-+Shampoo+and+Condition+Hair+-+Man+getting+hair+washed[1].jpg';
import img5 from '../assets/gallery/getlstd-property-photo[1].jpg';
import img6 from '../assets/gallery/istock-872361244-cropped-1624514729-1626177802[1].jpg';
import img7 from '../assets/gallery/istockphoto-1370130169-170667a[1].jpg';

const Gallery = () => {
    const [selectedImage, setSelectedImage] = useState(null);

    const galleryItems = [
        { id: 1, image: img1, title: 'Professional Styling' },
        { id: 2, image: img2, title: 'Hair Treatment' },
        { id: 3, image: img3, title: 'Head Massage' },
        // { id: 4, image: img4, title: 'Hair Wash Service' },
        { id: 5, image: img5, title: 'Salon Interior' },
        { id: 6, image: img6, title: 'Hair Coloring' },
        { id: 7, image: img7, title: 'Grooming Services' }
    ];

    const openLightbox = (item) => {
        setSelectedImage(item);
    };

    const closeLightbox = () => {
        setSelectedImage(null);
    };

    return (
        <div id="gallery" className="gallery-page">
            {/* Header */}
            <section className="gallery-header">
                <div className="container">
                    <h1 className="page-title animate-fade-in-down">Our Gallery</h1>
                    <p className="page-subtitle animate-fade-in-up">
                        Explore our portfolio of transformations and happy clients
                    </p>
                </div>
            </section>

            {/* Gallery Grid */}
            <section className="gallery-content section">
                <div className="container">
                    <div className="gallery-grid">
                        {galleryItems.map((item, index) => (
                            <div
                                key={item.id}
                                className="gallery-item animate-scale-in"
                                style={{ animationDelay: `${index * 0.05}s` }}
                                onClick={() => openLightbox(item)}
                            >
                                <div className="gallery-image-wrapper">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="gallery-image"
                                    />
                                    <div className="gallery-overlay">
                                        <h3 className="gallery-title">{item.title}</h3>
                                        <button className="view-btn">View</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Lightbox */}
            {selectedImage && (
                <div className="lightbox" onClick={closeLightbox}>
                    <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
                        <button className="lightbox-close" onClick={closeLightbox}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
                            </svg>
                        </button>
                        <div className="lightbox-image">
                            <img
                                src={selectedImage.image}
                                alt={selectedImage.title}
                            />
                            <h3>{selectedImage.title}</h3>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Gallery;
