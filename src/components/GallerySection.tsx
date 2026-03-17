import React from "react";

export const GallerySection: React.FC = () => {
  return (
    <section className="page-section">
      <div className="container">
        <p className="eyebrow">Gallery</p>
        <h2>Event &amp; Institute Highlights</h2>
        <p className="page-lead">
          This is a placeholder gallery section. You can replace the tiles below
          with real photos of events and institutes.
        </p>
        <div className="gallery-grid">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="gallery-tile">
              <div className="gallery-image-placeholder" />
              <p>Gallery Image {index + 1}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

