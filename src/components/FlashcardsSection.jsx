import React, { useState } from 'react';
import Embers from './Embers.jsx';

const CARDS = [
  { q: 'What is a Redstone Comparator?', a: 'A component that compares two values — similar to conditional statements in code!' },
  { q: 'What does API stand for?', a: 'Application Programming Interface — a crafting table for programs to exchange data!' },
  { q: 'What is Git?', a: 'A version control system — save points so you can always go back if something breaks!' },
  { q: 'What is Machine Learning?', a: 'Teaching computers to learn patterns, like villagers learning to trade better items!' },
];

function MinecraftFlashcard({ q, a }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div onClick={() => setFlipped(f => !f)} style={{ width:'100%', maxWidth:300, height:200, perspective:1000, cursor:'pointer' }}>
      <div style={{ position:'relative', width:'100%', height:'100%', transition:'transform 0.6s', transformStyle:'preserve-3d', transform: flipped ? 'rotateY(180deg)' : 'rotateY(0)' }}>
        <div style={{ position:'absolute', width:'100%', height:'100%', backfaceVisibility:'hidden', background:'linear-gradient(135deg, #2a1a1a, #1a0a0a)', border:'4px solid #ff3333', boxShadow:'0 0 20px rgba(255,51,51,.5), inset 0 0 20px rgba(0,0,0,.5)', padding:20, display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center' }}>
          <div style={{ fontFamily:"'Press Start 2P',monospace", fontSize:'.35rem', color:'#ff6666', marginBottom:12, textTransform:'uppercase', letterSpacing:2 }}>Question</div>
          <div style={{ fontFamily:"'Press Start 2P',monospace", fontSize:'.38rem', color:'#fff', textAlign:'center', lineHeight:2 }}>{q}</div>
          <div style={{ position:'absolute', bottom:12, fontFamily:"'Press Start 2P',monospace", fontSize:'.28rem', color:'#888' }}>Click to reveal</div>
        </div>
        <div style={{ position:'absolute', width:'100%', height:'100%', backfaceVisibility:'hidden', background:'linear-gradient(135deg, #1a2a1a, #0a1a0a)', border:'4px solid #33ff33', boxShadow:'0 0 20px rgba(51,255,51,.5), inset 0 0 20px rgba(0,0,0,.5)', padding:20, display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center', transform:'rotateY(180deg)' }}>
          <div style={{ fontFamily:"'Press Start 2P',monospace", fontSize:'.35rem', color:'#66ff66', marginBottom:12, textTransform:'uppercase', letterSpacing:2 }}>Answer</div>
          <div style={{ fontFamily:"'Press Start 2P',monospace", fontSize:'.35rem', color:'#fff', textAlign:'center', lineHeight:2 }}>{a}</div>
          <div style={{ position:'absolute', bottom:12, fontFamily:"'Press Start 2P',monospace", fontSize:'.28rem', color:'#888' }}>Click to flip back</div>
        </div>
      </div>
    </div>
  );
}

export default function FlashcardsSection() {
  return (
    <section id="flashcards">
      <Embers count={8} />
      <div className="section-inner">
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ fontFamily:"'Press Start 2P',monospace", fontSize:'clamp(.9rem,2.2vw,1.5rem)', color:'#ff5555', textShadow:'0 0 20px #ff5555', letterSpacing:4 }}>KNOWLEDGE SCROLLS</h2>
        </div>
        <div style={{ display:'flex', flexWrap:'wrap', gap:32, width:'100%', maxWidth:1200, justifyContent:'center' }}>
          {CARDS.map(c => <MinecraftFlashcard key={c.q} q={c.q} a={c.a} />)}
        </div>
      </div>
    </section>
  );
}
