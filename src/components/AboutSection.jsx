import React from 'react';
import Embers from './Embers.jsx';

export default function AboutSection() {
  return (
    <section id="about">
      <Embers count={10} />
      <div className="section-inner">
        {/* Title */}
        <div style={{ textAlign: 'center', marginBottom: 8 }}>
          <h2 style={{
            fontFamily: "'Press Start 2P', monospace",
            fontSize: 'clamp(.9rem, 2.2vw, 1.5rem)',
            color: '#ff5555',
            textAlign: 'center',
            textShadow: '0 0 20px #ff5555',
            letterSpacing: 4,
          }}>OUR STORY</h2>
        </div>

        {/* Story card — matching reference "Chapter 1" style */}
        <div style={{
          maxWidth: 800,
          width: '100%',
          background: 'linear-gradient(135deg, #2e2228 0%, #1e1420 100%)',
          border: '3px solid #8b7355',
          padding: 32,
          boxShadow: '0 0 30px rgba(139, 115, 85, 0.3)',
        }}>
          <div style={{
            fontFamily: "'Press Start 2P', monospace",
            fontSize: '.42rem',
            color: '#ffaa00',
            marginBottom: 20,
            letterSpacing: 2,
          }}>
            THE AWAKENING
          </div>
          <p style={{
            fontFamily: "'Press Start 2P', monospace",
            fontSize: '.42rem',
            color: '#fff',
            lineHeight: 2.2,
            marginBottom: 16,
          }}>
            In the depths of the digital realm, where circuits pulse with
            electric life and code flows like ancient rivers, a fellowship was
            forged. We are Tech Vayuna – guardians of innovation, architects
            of the future, and pioneers of the digital frontier.
          </p>
          <p style={{
            fontFamily: "'Press Start 2P', monospace",
            fontSize: '.42rem',
            color: '#eee',
            lineHeight: 2.2,
            marginBottom: 16,
          }}>
            Like the legendary phoenix rising from ashes of obsolete
            technology, we embrace transformation. Each line of code is a
            spell, each algorithm a quest, and every project a new adventure
            in the infinite world of possibilities.
          </p>
          <p style={{
            fontFamily: "'Press Start 2P', monospace",
            fontSize: '.42rem',
            color: '#fff',
            lineHeight: 2.2,
          }}>
            Our mission: to build, create, and innovate. To transform
            curiosity into knowledge, and knowledge into power. Join us as we
            craft the future, one pixel at a time.
          </p>
        </div>
      </div>
    </section>
  );
}
