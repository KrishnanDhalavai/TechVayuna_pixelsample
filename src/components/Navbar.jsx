import React, { useState, useEffect } from 'react';

const LINKS = [
  { href: '#hero',          label: 'HOME' },
  { href: '#story-1',      label: 'STORY' },
  { href: '#about',         label: 'ABOUT' },
  { href: '#members',       label: 'GUILD' },
  { href: '#achievements',  label: 'ACHV' },
  { href: '#events',        label: 'EVENTS' },
  { href: '#flashcards',    label: 'LEARN' },
  { href: '#contact',       label: 'JOIN' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const container = document.querySelector('.scroll-container');
    if (!container) return;
    const onScroll = () => setScrolled(container.scrollTop > 40);
    container.addEventListener('scroll', onScroll);
    return () => container.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 900,
      background: scrolled ? 'rgba(12,10,20,.96)' : 'rgba(12,10,20,.7)',
      borderBottom: '2px solid #6c2020',
      padding: '0 28px',
      height: 52,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      backdropFilter: 'blur(6px)',
      transition: 'background .3s',
      boxShadow: scrolled ? '0 2px 20px rgba(139,20,20,.5)' : 'none',
    }}>
      {/* Logo image */}
      <button
        onClick={() => {
          const c = document.querySelector('.scroll-container');
          if (c) c.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        style={{
          background: 'none', border: 'none', cursor: 'pointer', padding: 0,
          display: 'flex', alignItems: 'center',
        }}
        aria-label="Back to top"
      >
        <img
          src="/frames/logo.png"
          alt="Tech Vayuna"
          style={{
            height: 38,
            width: 'auto',
            filter: 'drop-shadow(0 0 8px rgba(255,70,0,.55))',
            transition: 'filter .3s',
            mixBlendMode: 'screen',
          }}
          onMouseEnter={e => e.target.style.filter = 'drop-shadow(0 0 16px rgba(255,80,0,.9))'}
          onMouseLeave={e => e.target.style.filter = 'drop-shadow(0 0 8px rgba(255,70,0,.55))'}
        />
      </button>

      {/* Nav links */}
      <div style={{ display: 'flex', gap: 20 }}>
        {LINKS.map(({ href, label }) => (
          <a key={href} href={href}
            onClick={e => {
              e.preventDefault();
              const id = href.slice(1);
              const el = document.getElementById(id);
              const container = document.querySelector('.scroll-container');
              if (el && container) el.scrollIntoView({ behavior: 'smooth' });
            }}
            style={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: '.42rem',
              color: '#dd5555',
              textDecoration: 'none',
              letterSpacing: 1,
              textTransform: 'uppercase',
              transition: 'color .2s, text-shadow .2s',
            }}
            onMouseEnter={e => {
              e.target.style.color = '#ff6666';
              e.target.style.textShadow = '0 0 8px #ff2222';
            }}
            onMouseLeave={e => {
              e.target.style.color = '#dd5555';
              e.target.style.textShadow = 'none';
            }}
          >{label}</a>
        ))}
      </div>
    </nav>
  );
}
