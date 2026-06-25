import React, { useState } from 'react';
import Embers from './Embers.jsx';

const EVENTS = [
  {
    title: 'Hackathon: Redstone Rumble',
    date: 'May 15, 2026',
    desc: '48-hour coding marathon. Build the most innovative redstone contraption using modern tech. Prizes include enchanted gear and XP boosts!',
  },
  {
    title: 'Workshop: Enchanting with AI',
    date: 'May 22, 2026',
    desc: 'Learn to craft intelligent systems using machine learning. From basic spells to advanced algorithms. All skill levels welcome!',
  },
  {
    title: 'Tech Talk: The Nether Update',
    date: 'June 1, 2026',
    desc: 'Industry experts discuss the latest in cloud computing, blockchain, and quantum algorithms. Portal opens at 6 PM!',
  },
];

function MinecraftNoticeBoard({ title, date, desc }) {
  return (
    <div style={{
      position: 'relative',
      background: 'linear-gradient(135deg, #8b7355 0%, #6b5335 100%)',
      border: '3px solid #4a3520',
      boxShadow: '0 4px 0 #2a1a10, inset 0 2px 0 #ab9375',
      padding: 16,
      maxWidth: 350,
      width: '100%',
    }}>
      {/* Wood grain texture */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
        background: 'repeating-linear-gradient(90deg, transparent, transparent 10px, rgba(0,0,0,0.1) 10px, rgba(0,0,0,0.1) 11px)',
        pointerEvents: 'none',
      }} />

      {/* Pinned paper */}
      <div style={{
        position: 'relative',
        background: 'linear-gradient(135deg, #fffef0 0%, #f5f4e0 100%)',
        border: '2px solid #d5d4c0',
        boxShadow: '2px 2px 4px rgba(0,0,0,0.3)',
        padding: 16,
        transform: 'rotate(-1deg)',
      }}>
        {/* Push pin */}
        <div style={{
          position: 'absolute', top: -8, right: 20,
          width: 12, height: 12,
          background: '#ff3333', borderRadius: '50%',
          boxShadow: '0 2px 4px rgba(0,0,0,0.5), inset 0 1px 0 #ff6666',
        }}>
          <div style={{
            position: 'absolute', top: '100%', left: '50%',
            transform: 'translateX(-50%)',
            width: 2, height: 6, background: '#888',
          }} />
        </div>

        <div style={{
          fontFamily: "'Press Start 2P', monospace",
          fontSize: '.48rem',
          color: '#000',
          marginBottom: 8,
          fontWeight: 'bold',
        }}>{title}</div>
        <div style={{
          fontFamily: "'Press Start 2P', monospace",
          fontSize: '.35rem',
          color: '#ff4444',
          marginBottom: 8,
          textTransform: 'uppercase',
        }}>{date}</div>
        <div style={{
          fontFamily: "'Press Start 2P', monospace",
          fontSize: '.35rem',
          color: '#333',
          lineHeight: 1.8,
        }}>{desc}</div>
      </div>
    </div>
  );
}

export default function EventsSection() {
  return (
    <section id="events">
      <Embers count={10} />
      <div className="section-inner">
        <div style={{ textAlign: 'center' }}>
          <h2 style={{
            fontFamily: "'Press Start 2P', monospace",
            fontSize: 'clamp(.9rem, 2.2vw, 1.5rem)',
            color: '#ff5555',
            textAlign: 'center',
            textShadow: '0 0 20px #ff5555',
            letterSpacing: 4,
          }}>QUEST BOARD</h2>
        </div>

        <div style={{
          display: 'flex', flexWrap: 'wrap', gap: 32,
          justifyContent: 'center', width: '100%', maxWidth: 1200,
        }}>
          {EVENTS.map(ev => (
            <MinecraftNoticeBoard key={ev.title} title={ev.title} date={ev.date} desc={ev.desc} />
          ))}
        </div>
      </div>
    </section>
  );
}
