import React from "react";
import { Routes, Route } from "react-router-dom";
import { Header } from "./components/Header";
import { HeroBooking } from "./components/HeroBooking";
import { InstitutesSection } from "./components/InstitutesSection";
import { Footer } from "./components/Footer";
import { AboutSection } from "./components/AboutSection";
import { GallerySection } from "./components/GallerySection";
import { ContactSection } from "./components/ContactSection";

const App: React.FC = () => {
  return (
    <div className="app-root">
      <Header />
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <HeroBooking />
                <InstitutesSection />
              </>
            }
          />
          <Route path="/about" element={<AboutSection />} />
          <Route path="/institutes" element={<InstitutesSection />} />
          <Route path="/gallery" element={<GallerySection />} />
          <Route path="/contact" element={<ContactSection />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default App;

