import React, { useRef, useMemo } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar           from './components/Navbar.jsx';
import GlobalPhoenix    from './components/GlobalPhoenix.jsx';
import HeroSection      from './components/HeroSection.jsx';
import StorySection     from './components/StorySection.jsx';
import TransformSection from './components/TransformSection.jsx';
import AboutSection     from './components/AboutSection.jsx';
import MembersSection   from './components/MembersSection.jsx';
import AchievementsSection from './components/AchievementsSection.jsx';
import EventsSection    from './components/EventsSection.jsx';
import FlashcardsSection from './components/FlashcardsSection.jsx';
import ContactSection   from './components/ContactSection.jsx';
import MembersPage      from './components/MembersPage.jsx';
import './App.css';

const STAR_COLORS = ['#ff3333', '#ff6600', '#ffaa00', '#ff00ff'];

function HomePage() {
  const scrollRef = useRef(null);

  const stars = useMemo(() =>
    Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      color: STAR_COLORS[Math.floor(Math.random() * 4)],
      opacity: Math.random() * 0.5 + 0.3,
      dur: `${Math.random() * 3 + 2}s`,
    })), []);

  return (
    <div className="app-root">
      <Navbar />
      <GlobalPhoenix scrollRef={scrollRef} />

      {/* Particle stars */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
        {stars.map(s => (
          <div key={s.id} style={{
            position: 'absolute', left: s.left, top: s.top,
            width: 2, height: 2, background: s.color,
            opacity: s.opacity,
            animation: `twinkle ${s.dur} ease-in-out infinite`,
          }} />
        ))}
      </div>

      <div className="scroll-container" ref={scrollRef}>
        <HeroSection />
        <StorySection />
        <TransformSection />
        <AboutSection />
        <MembersSection />
        <AchievementsSection />
        <EventsSection />
        <FlashcardsSection />
        <ContactSection />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/members" element={<MembersPage />} />
    </Routes>
  );
}

