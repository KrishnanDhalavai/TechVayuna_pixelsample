import React, { useState } from 'react';
import Embers from './Embers.jsx';

export default function ContactSection() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" style={{
      background: 'radial-gradient(ellipse at 50% 100%, #4a1828 0%, #201020 50%, #0e0a16 100%)',
    }}>
      <Embers count={20} />
      <div className="section-inner">
        <h2 style={{ fontFamily:"'Press Start 2P',monospace", fontSize:'clamp(.9rem,2.2vw,1.5rem)', color:'#ff5555', textShadow:'0 0 20px #ff5555', letterSpacing:4, textAlign:'center' }}>
          JOIN THE QUEST
        </h2>

        {sent ? (
          <div style={{ textAlign:'center', animation:'slide-up .5s ease' }}>
            <p style={{ fontSize:48, marginBottom:16 }}>🔥</p>
            <p style={{ fontFamily:"'Press Start 2P',monospace", fontSize:'.55rem', color:'#ff4444', letterSpacing:2 }}>MESSAGE SENT!</p>
            <p style={{ fontFamily:"'Press Start 2P',monospace", fontSize:'.4rem', color:'#7c3030', marginTop:12 }}>THE FORGE AWAITS YOU.</p>
          </div>
        ) : (
          <div style={{
            maxWidth:600, width:'100%',
            background:'linear-gradient(135deg, #1e1420 0%, #120c1a 100%)',
            border:'3px solid #ff4444',
            padding:40,
            boxShadow:'0 0 40px rgba(255,51,51,0.4)',
          }}>
            <div style={{ fontFamily:"'Press Start 2P',monospace", fontSize:'.42rem', color:'#fff', textAlign:'center', marginBottom:32, lineHeight:1.8 }}>
              Ready to craft your future? The portal is open. Join our guild of digital pioneers and embark on epic adventures in code, creativity, and innovation.
            </div>
            <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
              <input type="text" placeholder="Your Minecraft Username" style={{
                fontFamily:"'Press Start 2P',monospace", fontSize:'.38rem',
                background:'#1a1222', border:'2px solid #ff4444',
                padding:'12px 16px', color:'#fff', outline:'none',
              }} />
              <input type="email" placeholder="Your Enchanted Email" style={{
                fontFamily:"'Press Start 2P',monospace", fontSize:'.38rem',
                background:'#1a1222', border:'2px solid #ff4444',
                padding:'12px 16px', color:'#fff', outline:'none',
              }} />
              <textarea placeholder="Tell us your quest..." rows={4} style={{
                fontFamily:"'Press Start 2P',monospace", fontSize:'.38rem',
                background:'#1a1222', border:'2px solid #ff4444',
                padding:'12px 16px', color:'#fff', outline:'none', resize:'none',
              }} />
              <button onClick={() => setSent(true)} style={{
                fontFamily:"'Press Start 2P',monospace", fontSize:'.45rem',
                background:'#ff3333', border:'3px solid #cc2222',
                color:'#fff', padding:16, cursor:'pointer',
                boxShadow:'0 0 20px rgba(255,51,51,0.5)',
                transition:'all 0.3s ease',
              }}
              onMouseEnter={e => { e.currentTarget.style.background='#ff5555'; e.currentTarget.style.boxShadow='0 0 30px rgba(255,51,51,0.8)'; }}
              onMouseLeave={e => { e.currentTarget.style.background='#ff3333'; e.currentTarget.style.boxShadow='0 0 20px rgba(255,51,51,0.5)'; }}
              >SEND MESSAGE_</button>
            </div>
          </div>
        )}

       
      </div>
    </section>
  );
}
