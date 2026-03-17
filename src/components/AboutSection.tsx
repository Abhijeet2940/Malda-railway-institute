import React from "react";

export const AboutSection: React.FC = () => {
  return (
    <section className="page-section">
      <div className="container">
        <p className="eyebrow">About</p>
        <h2>Howrah Division Railway Institutes</h2>
        <p className="page-lead">
          Howrah Division&apos;s railway institutes are historic community hubs for
          railway staff and their families, hosting cultural events, sports,
          education, and social gatherings across the region.
        </p>
        <div className="page-grid">
          <div>
            <h3>Heritage &amp; Community</h3>
            <p>
              From Gulmohar Railway Institute in Howrah to Eastern Railway
              Institute in Azimganj, each centre blends heritage architecture
              with upgraded facilities to support seminars, workshops,
              celebrations, and recreational activities.
            </p>
          </div>
          <div>
            <h3>Facilities</h3>
            <p>
              Auditoriums, libraries, indoor games, open-air gyms, schools and
              training spaces are available, making these institutes ideal venues
              for events and capacity-building programmes throughout the year.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

