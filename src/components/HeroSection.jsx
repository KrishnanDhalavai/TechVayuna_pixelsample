import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Embers from './Embers.jsx';

const TAGLINE = 'THE DIGITAL HORIZON AWAITS';

export default function HeroSection() {
  const [typed, setTyped] = useState('');
  const [blink, setBlink]  = useState(true);
  const sectionRef = useRef(null);
  const logoRef    = useRef(null);
  const subRef     = useRef(null);
  const btnRef     = useRef(null);

  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      setTyped(TAGLINE.slice(0, ++i));
      if (i >= TAGLINE.length) clearInterval(t);
    }, 55);
    return () => clearInterval(t);
  }, []);

  useGSAP(() => {
    const tl = gsap.timeline({ delay: 0.3 });
    tl.from(logoRef.current,  { y: -60, opacity: 0, duration: 1,   ease: 'power3.out' })
      .from(subRef.current,   { y:  30, opacity: 0, duration: 0.7, ease: 'power2.out' }, '-=0.4')
      .from(btnRef.current,   { y:  20, opacity: 0, duration: 0.6, ease: 'back.out(2)' }, '-=0.3');
  }, { scope: sectionRef });

  return (
    <section id="hero" ref={sectionRef} style={{ background: '#0c0a14' }}>
      <Embers count={18} />

      {/* Redstone ore dots decoration */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: [
          'radial-gradient(circle 2px at 15% 25%, rgba(180,0,0,.5) 0%, transparent 100%)',
          'radial-gradient(circle 2px at 72% 68%, rgba(180,0,0,.4) 0%, transparent 100%)',
          'radial-gradient(circle 1px at 55% 15%, rgba(255,60,0,.35) 0%, transparent 100%)',
          'radial-gradient(circle 1px at 88% 40%, rgba(180,0,0,.3) 0%, transparent 100%)',
          'radial-gradient(circle 2px at 30% 80%, rgba(180,0,0,.4) 0%, transparent 100%)',
        ].join(','),
      }} />

      <div className="section-inner" style={{ gap: 20, textAlign: 'center' }}>
        {/* Title text (no logo — the bird IS the identity) */}
        <div ref={logoRef} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <h1 style={{
            fontFamily: "'Press Start 2P', monospace",
            fontSize: 'clamp(1.2rem, 3.5vw, 2.2rem)',
            color: '#ff5555',
            textShadow: '0 0 20px #ff5555, 0 0 60px rgba(255,40,40,0.3)',
            letterSpacing: 6,
            textAlign: 'center',
          }}>
            TECH VAYUNA
          </h1>
          <div style={{
            width: 120, height: 3,
            background: 'linear-gradient(90deg, transparent, #ff6600, #ff3333, #ff6600, transparent)',
            boxShadow: '0 0 10px rgba(255,100,0,0.5)',
          }} />
        </div>

        {/* Tagline typewriter */}
        <p ref={subRef} style={{
          fontFamily: "'Press Start 2P', monospace",
          fontSize: '.55rem',
          color: '#dd6666',
          letterSpacing: 4,
          minHeight: '1.5rem',
        }}>
          {typed}<span style={{ animation: 'mc-blink 1s step-end infinite', opacity: blink ? 1 : 0 }}>_</span>
        </p>

        {/* Redstone bar decoration */}
        <div style={{
          width: 200, height: 4,
          background: 'linear-gradient(90deg, transparent, #b22222, #ff4444, #b22222, transparent)',
          boxShadow: '0 0 10px #8b0000',
        }} />

        {/* CTA */}
        <button
          ref={btnRef}
          className="pixel-btn hot"
          onClick={() => {
            const el = document.getElementById('about');
            const c  = document.querySelector('.scroll-container');
            if (el && c) el.scrollIntoView({ behavior: 'smooth' });
          }}
          style={{ marginTop: 12 }}
        >
          START_
        </button>

        {/* Scroll hint */}
        <p style={{
          position: 'absolute', bottom: 28, left: '50%',
          transform: 'translateX(-50%)',
          fontFamily: "'Press Start 2P', monospace",
          fontSize: '.38rem', color: '#7c3030',
          letterSpacing: 3,
          animation: 'mc-blink 1.8s step-end infinite',
        }}>▼ SCROLL ▼</p>
      </div>
    </section>
  );
}
