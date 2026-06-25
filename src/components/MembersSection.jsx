import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Embers from './Embers.jsx';

// Core team — heads only on main page
const HEADS = [
  { name: 'ALEX_DEV',    role: 'PRESIDENT',       color: '#3366cc' },
  { name: 'STEVE_CODE',  role: 'VICE PRESIDENT',  color: '#ff6600' },
  { name: 'ENDER_TECH',  role: 'TECH LEAD',       color: '#9933ff' },
  { name: 'CREEPER_AI',  role: 'DESIGN LEAD',     color: '#33cc33' },
];

function MinecraftMemberCard({ name, role, color }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: 'linear-gradient(to bottom, #2a2a2a, #1a1a1a)',
        border: '3px solid #555',
        boxShadow: hovered
          ? '0 8px 0 #000, inset 0 2px 0 #3a3a3a, 0 0 30px rgba(255,51,51,.6)'
          : '0 4px 0 #000, inset 0 2px 0 #3a3a3a, 0 0 20px rgba(255,51,51,.3)',
        padding: 20, position: 'relative',
        transition: 'all 0.3s ease', cursor: 'pointer',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
      }}
    >
      <div style={{ display:'flex', justifyContent:'center', marginBottom:16 }}>
        <div style={{
          width:64, height:64, background:color,
          border:'2px solid #000',
          boxShadow:'inset 4px 4px 0 rgba(255,255,255,.3), inset -4px -4px 0 rgba(0,0,0,.3)',
          position:'relative',
        }}>
          <div style={{ position:'absolute', left:16, top:24, width:8, height:8, background:'#000' }} />
          <div style={{ position:'absolute', left:40, top:24, width:8, height:8, background:'#000' }} />
          <div style={{ position:'absolute', left:24, top:40, width:16, height:4, background:'#000' }} />
        </div>
      </div>
      <div style={{ background:'#000', border:'2px solid #ff3333', padding:8, marginBottom:8, textAlign:'center' }}>
        <div style={{ fontFamily:"'Press Start 2P',monospace", fontSize:'.42rem', color:'#fff', letterSpacing:1 }}>{name}</div>
      </div>
      <div style={{
        background:'linear-gradient(to right, #b02020, #ff3333)',
        border:'2px solid #000', padding:6, textAlign:'center',
        fontFamily:"'Press Start 2P',monospace", fontSize:'.3rem',
        color:'#fff', textTransform:'uppercase', letterSpacing:1,
      }}>{role}</div>
      <div style={{ position:'absolute', top:8, right:8, width:4, height:4, background:'#ff3333', opacity:.6 }} />
      <div style={{ position:'absolute', bottom:8, left:8, width:4, height:4, background:'#ff6666', opacity:.4 }} />
    </div>
  );
}

export default function MembersSection() {
  const navigate = useNavigate();

  return (
    <section id="members">
      <Embers count={8} />
      <div className="section-inner">
        <div style={{ textAlign:'center' }}>
          <h2 style={{
            fontFamily:"'Press Start 2P',monospace",
            fontSize:'clamp(.9rem,2.2vw,1.5rem)',
            color:'#ff5555', textShadow:'0 0 20px #ff5555', letterSpacing:4,
          }}>THE GUILD</h2>
          <p style={{
            fontFamily:"'Press Start 2P',monospace",
            fontSize:'.35rem', color:'#aa6666', marginTop:8,
          }}>LEADERSHIP COUNCIL</p>
        </div>

        <div style={{
          display:'grid',
          gridTemplateColumns:'repeat(auto-fit, minmax(200px, 1fr))',
          gap:32, width:'100%', maxWidth:900,
        }}>
          {HEADS.map(m => (
            <MinecraftMemberCard key={m.name} name={m.name} role={m.role} color={m.color} />
          ))}
        </div>

        <button
          onClick={() => navigate('/members')}
          className="pixel-btn hot"
          style={{ marginTop: 24 }}
        >
          VIEW ALL MEMBERS →
        </button>
      </div>
    </section>
  );
}
