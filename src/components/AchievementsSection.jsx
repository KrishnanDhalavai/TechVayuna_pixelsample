import React, { useEffect, useRef, useState } from 'react';
import Embers from './Embers.jsx';

const ACHIEVEMENTS = [
  { title: 'First Steps',        desc: 'Founded Tech Vayuna Club',              delay: 200  },
  { title: 'Getting an Upgrade', desc: 'Won Best Project at CodeFest 2025',     delay: 600  },
  { title: 'Diamond!',           desc: 'Reached 500+ Members',                  delay: 1000 },
  { title: 'Enchanter',          desc: 'Published 10+ Open Source Projects',     delay: 1400 },
  { title: 'The End?',           desc: 'Organized First National Tech Summit',   delay: 1800 },
];

function MinecraftAchievement({ title, desc, delay }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setTimeout(() => setVisible(true), delay);
      }
    }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [delay]);

  return (
    <div ref={ref} style={{
      position: 'relative',
      width: '100%',
      maxWidth: 500,
      background: 'linear-gradient(to bottom, #3a2a22 0%, #2a1c16 100%)',
      border: '2px solid #000',
      boxShadow: '0 4px 0 #000, inset 0 2px 0 #5a4a3a',
      padding: '12px 16px',
      transform: visible ? 'translateX(0)' : 'translateX(-120%)',
      opacity: visible ? 1 : 0,
      transition: 'all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
    }}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        {/* Achievement icon - redstone block */}
        <div style={{
          width: 40, height: 40,
          background: 'linear-gradient(135deg, #ff3333 0%, #b02020 100%)',
          border: '2px solid #000',
          boxShadow: 'inset 2px 2px 0 #ff6666, inset -2px -2px 0 #800000',
          flexShrink: 0,
          position: 'relative',
        }}>
          <div style={{ position: 'absolute', top: 8, left: 8, width: 24, height: 24, background: '#ff6666', opacity: 0.5 }} />
          <div style={{ position: 'absolute', top: 12, left: 12, width: 16, height: 16, background: '#ff9999', opacity: 0.7 }} />
        </div>

        <div style={{ flex: 1 }}>
          <div style={{
            fontFamily: "'Press Start 2P', monospace",
            fontSize: '.35rem',
            color: '#ffff55',
            marginBottom: 4,
            textTransform: 'uppercase',
            letterSpacing: 1,
          }}>Achievement Get!</div>
          <div style={{
            fontFamily: "'Press Start 2P', monospace",
            fontSize: '.48rem',
            color: '#fff',
            marginBottom: 2,
          }}>{title}</div>
          <div style={{
            fontFamily: "'Press Start 2P', monospace",
            fontSize: '.34rem',
            color: '#ccc',
          }}>{desc}</div>
        </div>
      </div>
    </div>
  );
}

export default function AchievementsSection() {
  return (
    <section id="achievements">
      <Embers count={12} />
      <div className="section-inner">
        <div style={{ textAlign: 'center' }}>
          <h2 style={{
            fontFamily: "'Press Start 2P', monospace",
            fontSize: 'clamp(.9rem, 2.2vw, 1.5rem)',
            color: '#ff5555',
            textAlign: 'center',
            textShadow: '0 0 20px #ff5555',
            letterSpacing: 4,
          }}>ACHIEVEMENTS</h2>
        </div>

        <div style={{
          display: 'flex', flexDirection: 'column', gap: 20,
          width: '100%', alignItems: 'center',
          overflowY: 'auto', maxHeight: '70vh',
        }}>
          {ACHIEVEMENTS.map(a => (
            <MinecraftAchievement key={a.title} title={a.title} desc={a.desc} delay={a.delay} />
          ))}
        </div>
      </div>
    </section>
  );
}
