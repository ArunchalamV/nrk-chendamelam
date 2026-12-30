import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';

const galleryItems = [
  {
    id: 1,
    title: 'Grand Temple Procession',
    category: 'Temple Festival',
    src: 'https://images.unsplash.com/photo-1609766418204-94aae0ecfdfc?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 2,
    title: 'Wedding Baraat Welcome',
    category: 'Wedding',
    src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 3,
    title: 'Ilathalam Rhythm Sync',
    category: 'Live Beats',
    src: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 4,
    title: 'Evening Utsavam Melam',
    category: 'Festival',
    src: 'https://images.unsplash.com/photo-1533174072543-7a7ac3215aa0?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 5,
    title: 'Royal Inauguration Entry',
    category: 'Inauguration',
    src: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 6,
    title: 'Chenda Ensemble Close-up',
    category: 'Craftsmanship',
    src: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80',
  },
];

const Gallery = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const closeLightbox = () => setActiveIndex(null);

  const showPrev = (e) => {
    e.stopPropagation();
    setActiveIndex((prev) =>
      prev === 0 ? galleryItems.length - 1 : prev - 1
    );
  };

  const showNext = (e) => {
    e.stopPropagation();
    setActiveIndex((prev) =>
      prev === galleryItems.length - 1 ? 0 : prev + 1
    );
  };

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === 0 ? galleryItems.length - 1 : prev - 1
        );
      }
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === galleryItems.length - 1 ? 0 : prev + 1
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex]);

  return (
    <section id="gallery" className="gallery-section">
      <div className="section-container">
        <div className="section-header">
          <h2 className="section-title">LIVE MOMENTS & FESTIVAL GALLERY</h2>
          <p className="section-subtitle">
            Glimpses of Our High-Energy Beats across Festivals & Weddings
          </p>
        </div>

        <div className="gallery-grid">
          {galleryItems.map((item, index) => (
            <div
              key={item.id}
              className="gallery-card"
              onClick={() => setActiveIndex(index)}
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                decoding="async"
              />
              <div className="gallery-overlay">
                <ZoomIn size={24} className="zoom-icon" />
                <span className="gallery-cat">{item.category}</span>
                <h4>{item.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeIndex !== null && (
        <div className="lightbox-backdrop" onClick={closeLightbox}>
          <button
            type="button"
            className="lightbox-close"
            onClick={closeLightbox}
            aria-label="Close gallery preview"
          >
            <X size={28} />
          </button>

          <button
            type="button"
            className="lightbox-nav prev"
            onClick={showPrev}
            aria-label="Previous photo"
          >
            <ChevronLeft size={32} />
          </button>

          <div
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={galleryItems[activeIndex].src}
              alt={galleryItems[activeIndex].title}
            />
            <div className="lightbox-caption">
              <span>{galleryItems[activeIndex].category}</span>
              <h4>{galleryItems[activeIndex].title}</h4>
            </div>
          </div>

          <button
            type="button"
            className="lightbox-nav next"
            onClick={showNext}
            aria-label="Next photo"
          >
            <ChevronRight size={32} />
          </button>
        </div>
      )}
    </section>
  );
};

export default Gallery;

