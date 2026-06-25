import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

/*
 * MembersPage — Full members directory
 * ─────────────────────────────────────
 * PLACEHOLDER DATA: Replace with actual member data when available.
 * Each member needs: name, role, color (avatar hue), department
 */

const DEPARTMENTS = ['ALL', 'LEADERSHIP', 'TECH', 'DESIGN', 'EVENTS', 'PR'];

// TODO: Replace with real member data from club
const ALL_MEMBERS = [
  { name: 'ALEX_DEV',     role: 'PRESIDENT',          color: '#3366cc', dept: 'LEADERSHIP' },
  { name: 'STEVE_CODE',   role: 'VICE PRESIDENT',     color: '#ff6600', dept: 'LEADERSHIP' },
  { name: 'ENDER_TECH',   role: 'TECH LEAD',          color: '#9933ff', dept: 'LEADERSHIP' },
  { name: 'CREEPER_AI',   role: 'DESIGN LEAD',        color: '#33cc33', dept: 'LEADERSHIP' },
  { name: 'DIAMOND_UI',   role: 'FRONTEND DEV',       color: '#00ccff', dept: 'TECH' },
  { name: 'NOTCH_DB',     role: 'BACKEND DEV',        color: '#cc6600', dept: 'TECH' },
  { name: 'BLAZE_ML',     role: 'ML ENGINEER',        color: '#ff3300', dept: 'TECH' },
  { name: 'IRON_SYS',     role: 'DEVOPS',             color: '#888888', dept: 'TECH' },
  { name: 'GOLD_PIX',     role: 'UI DESIGNER',        color: '#ffcc00', dept: 'DESIGN' },
  { name: 'EMERALD_UX',   role: 'UX RESEARCHER',      color: '#00cc66', dept: 'DESIGN' },
  { name: 'LAPIS_GFX',    role: 'GRAPHIC ARTIST',     color: '#3355cc', dept: 'DESIGN' },
  { name: 'REDSTONE_EV',  role: 'EVENTS HEAD',        color: '#cc0033', dept: 'EVENTS' },
  { name: 'QUARTZ_PR',    role: 'PR COORDINATOR',     color: '#eeddcc', dept: 'PR' },
  { name: 'OBSIDIAN_SEC', role: 'SECURITY ANALYST',   color: '#332244', dept: 'TECH' },
  { name: 'COPPER_WEB',   role: 'WEB DEVELOPER',      color: '#cc8855', dept: 'TECH' },
  { name: 'AMETHYST_VID', role: 'VIDEO EDITOR',       color: '#9944cc', dept: 'DESIGN' },
];

function MemberCard({ name, role, color, dept }) {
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
        transition: 'all 0.3s ease', cursor: 'default',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
      }}
    >
      <div style={{ display:'flex', justifyContent:'center', marginBottom:16 }}>
        <div style={{
          width:56, height:56, background:color,
          border:'2px solid #000',
          boxShadow:'inset 4px 4px 0 rgba(255,255,255,.3), inset -4px -4px 0 rgba(0,0,0,.3)',
          position:'relative',
        }}>
          <div style={{ position:'absolute', left:14, top:20, width:7, height:7, background:'#000' }} />
          <div style={{ position:'absolute', left:35, top:20, width:7, height:7, background:'#000' }} />
          <div style={{ position:'absolute', left:20, top:36, width:14, height:3, background:'#000' }} />
        </div>
      </div>
      <div style={{ background:'#0e0a16', border:'2px solid #ff4444', padding:8, marginBottom:8, textAlign:'center' }}>
        <div style={{ fontFamily:"'Press Start 2P',monospace", fontSize:'.38rem', color:'#fff', letterSpacing:1 }}>{name}</div>
      </div>
      <div style={{
        background:'linear-gradient(to right, #b02020, #ff3333)',
        border:'2px solid #000', padding:5, textAlign:'center',
        fontFamily:"'Press Start 2P',monospace", fontSize:'.28rem',
        color:'#fff', textTransform:'uppercase', letterSpacing:1,
        marginBottom:6,
      }}>{role}</div>
      <div style={{
        textAlign:'center', fontFamily:"'Press Start 2P',monospace",
        fontSize:'.24rem', color:'#999', letterSpacing:1,
      }}>[{dept}]</div>
    </div>
  );
}

// Generate particle stars
function Stars() {
  const stars = useMemo(() =>
    Array.from({ length: 40 }, (_, i) => ({
      id: i,
      left: `${Math.random()*100}%`,
      top: `${Math.random()*100}%`,
      color: ['#ff3333','#ff6600','#ffaa00','#ff00ff'][Math.floor(Math.random()*4)],
      opacity: Math.random()*0.5+0.3,
      dur: `${Math.random()*3+2}s`,
    })), []);
  return (
    <div style={{ position:'fixed', inset:0, pointerEvents:'none', zIndex:0 }}>
      {stars.map(s => (
        <div key={s.id} style={{
          position:'absolute', left:s.left, top:s.top,
          width:2, height:2, background:s.color,
          opacity:s.opacity, animation:`twinkle ${s.dur} ease-in-out infinite`,
        }} />
      ))}
    </div>
  );
}

export default function MembersPage() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('ALL');

  const filtered = filter === 'ALL'
    ? ALL_MEMBERS
    : ALL_MEMBERS.filter(m => m.dept === filter);

  return (
    <div style={{
      minHeight:'100vh', background:'#0c0a14',
      position:'relative', overflow:'auto',
    }}>
      <Stars />

      {/* Header */}
      <div style={{
        position:'sticky', top:0, zIndex:100,
        background:'rgba(12,10,20,.96)',
        borderBottom:'2px solid #6c2020',
        padding:'0 28px', height:52,
        display:'flex', alignItems:'center', justifyContent:'space-between',
        backdropFilter:'blur(6px)',
      }}>
        <button onClick={() => navigate('/')} style={{
          background:'none', border:'none', cursor:'pointer', padding:0,
          display:'flex', alignItems:'center',
        }}>
          <img src="/frames/logo.png" alt="Tech Vayuna" style={{
            height:38, width:'auto', mixBlendMode:'screen',
            filter:'drop-shadow(0 0 8px rgba(255,70,0,.55))',
          }} />
        </button>
        <button onClick={() => navigate('/')} style={{
          fontFamily:"'Press Start 2P',monospace", fontSize:'.4rem',
          color:'#dd5555', background:'none', border:'1px solid #6c2020',
          padding:'8px 16px', cursor:'pointer',
          transition:'all .2s',
        }}
        onMouseEnter={e => { e.target.style.borderColor='#ff4444'; e.target.style.color='#ff7777'; }}
        onMouseLeave={e => { e.target.style.borderColor='#6c2020'; e.target.style.color='#dd5555'; }}
        >← BACK</button>
      </div>

      {/* Content */}
      <div style={{
        maxWidth:1200, margin:'0 auto', padding:'40px 24px',
        position:'relative', zIndex:1,
      }}>
        <h1 style={{
          fontFamily:"'Press Start 2P',monospace",
          fontSize:'clamp(.9rem,2.2vw,1.5rem)',
          color:'#ff5555', textShadow:'0 0 20px #ff5555',
          textAlign:'center', letterSpacing:4, marginBottom:12,
        }}>GUILD MEMBERS</h1>

        <p style={{
          fontFamily:"'Press Start 2P',monospace",
          fontSize:'.35rem', color:'#aa6666', textAlign:'center', marginBottom:32,
        }}>ALL REGISTERED GUILD MEMBERS</p>

        {/* Department filter */}
        <div style={{
          display:'flex', gap:8, justifyContent:'center',
          flexWrap:'wrap', marginBottom:32,
        }}>
          {DEPARTMENTS.map(d => (
            <button key={d} onClick={() => setFilter(d)} style={{
              fontFamily:"'Press Start 2P',monospace", fontSize:'.3rem',
              background: filter === d ? '#ff4444' : 'transparent',
              border: `2px solid ${filter === d ? '#ff4444' : '#6c2020'}`,
              color: filter === d ? '#fff' : '#aa6666',
              padding:'6px 14px', cursor:'pointer',
              transition:'all .2s', letterSpacing:1,
            }}>{d}</button>
          ))}
        </div>

        {/* Member grid */}
        <div style={{
          display:'grid',
          gridTemplateColumns:'repeat(auto-fill, minmax(200px, 1fr))',
          gap:24,
        }}>
          {filtered.map(m => (
            <MemberCard key={m.name} {...m} />
          ))}
        </div>

        <p style={{
          fontFamily:"'Press Start 2P',monospace",
          fontSize:'.28rem', color:'#7c3030', textAlign:'center',
          marginTop:40,
        }}>
          TECH VAYUNA © 2026 | CRAFTED WITH REDSTONE & PASSION
        </p>
      </div>
    </div>
  );
}
