import React, { useRef, useEffect, useMemo } from 'react';
import gsap from 'gsap';
import Embers from './Embers.jsx';
import MinecraftBlock from './MinecraftBlock.jsx';
import MinecraftTree from './MinecraftTree.jsx';

/*
 * Story: A student (bird) is lost → weathers a storm → finds the light (the club)
 * Text: short, punchy, no text boxes. Alternating left/right.
 * BG elements: rain, trees (2D CSS), sun — all behind content, NASA Prospect style.
 */

// ─── Rain ───
function RainEffect({ intensity = 80 }) {
  const drops = useMemo(() =>
    Array.from({ length: intensity }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 2}s`,
      dur: `${0.4 + Math.random() * 0.4}s`,
      opacity: 0.2 + Math.random() * 0.4,
      w: Math.random() > 0.7 ? 2 : 1,
      h: 12 + Math.random() * 18,
    })), [intensity]);
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1, overflow: 'hidden' }}>
      {drops.map(d => (
        <div key={d.id} style={{
          position: 'absolute', left: d.left, top: '-30px',
          width: d.w, height: d.h,
          background: `linear-gradient(180deg, transparent, rgba(150,180,255,${d.opacity}))`,
          animation: `rain-fall ${d.dur} linear infinite`,
          animationDelay: d.delay,
        }} />
      ))}
    </div>
  );
}

// ─── Thunder Flash ───
function ThunderFlash() {
  const ref = useRef(null);
  useEffect(() => {
    const flash = () => {
      if (!ref.current) return;
      gsap.to(ref.current, {
        opacity: 0.15, duration: 0.05, yoyo: true, repeat: 3, ease: 'power4.in',
        onComplete: () => { if (ref.current) ref.current.style.opacity = 0; },
      });
    };
    const schedule = () => setTimeout(() => { flash(); schedule(); }, 3000 + Math.random() * 4000);
    schedule();
  }, []);
  return (
    <div ref={ref} style={{
      position: 'absolute', inset: 0,
      background: 'rgba(200,210,255,0.12)',
      pointerEvents: 'none', zIndex: 1, opacity: 0,
    }} />
  );
}

// ─── Pixel Sun ───
function PixelSun({ opacity = 0 }) {
  return (
    <div style={{
      position: 'absolute', right: '12%', top: '10%',
      width: 70, height: 70,
      background: 'linear-gradient(135deg, #ffdd44, #ffaa00)',
      border: '3px solid #ff8800',
      boxShadow: '0 0 40px rgba(255,200,0,0.6), 0 0 80px rgba(255,150,0,0.3), 0 0 140px rgba(255,100,0,0.15)',
      imageRendering: 'pixelated',
      pointerEvents: 'none', zIndex: 1,
      opacity,
    }}>
      <div style={{ position: 'absolute', inset: 6, background: 'rgba(255,255,200,0.4)' }} />
    </div>
  );
}

// ─── Story Chapter ───
function StoryChapter({ id, label, title, lines, align, index, children }) {
  const textRef = useRef(null);
  const titleRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        const fromX = align === 'left' ? -60 : 60;
        gsap.fromTo(titleRef.current, { x: fromX, opacity: 0 }, { x: 0, opacity: 1, duration: 0.8, ease: 'power2.out' });
        gsap.fromTo(textRef.current, { x: fromX, opacity: 0 }, { x: 0, opacity: 1, duration: 1, ease: 'power2.out', delay: 0.3 });
      }
    }, { threshold: 0.5 });
    obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, [align]);

  const isFinal = index === 3;
  const titleColor = isFinal ? '#ffcc00' : '#ff5555';
  const titleGlow = isFinal
    ? '0 0 20px #ffaa00, 0 0 50px rgba(255,170,0,0.3)'
    : '0 0 20px #ff5555, 0 0 50px rgba(255,60,60,0.3)';

  return (
    <section id={id} ref={sectionRef} style={{ position: 'relative', overflow: 'hidden' }}>
      {children}
      <Embers count={10} />

      <div className="section-inner" style={{
        alignItems: align === 'left' ? 'flex-start' : 'flex-end',
        justifyContent: 'center',
        textAlign: align,
        padding: '5rem 8% 3rem',
        zIndex: 5,
        position: 'relative',
      }}>
        <div style={{ maxWidth: 550 }}>
          <h2 ref={titleRef} style={{
            fontFamily: "'Press Start 2P', monospace",
            fontSize: 'clamp(1.3rem, 3vw, 2rem)',
            color: titleColor,
            textShadow: titleGlow,
            letterSpacing: 5,
            marginBottom: 24,
            opacity: 0,
          }}>{title}</h2>

          <div ref={textRef} style={{ opacity: 0 }}>
            {lines.map((line, i) => (
              <p key={i} style={{
                fontFamily: "'Press Start 2P', monospace",
                fontSize: 'clamp(.75rem, 2vw, 1.1rem)',
                color: '#e0ddd8',
                lineHeight: 2.2,
                marginBottom: 16,
              }}>{line}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Export ───
export default function StorySection() {
  return (
    <>
      {/* Chapter 1 — Lost */}
      <StoryChapter
        id="story-1" label="CHAPTER I" title="LOST IN THE VOID"
        lines={["No direction. No signal.", "Just a blinking cursor in the dark."]}
        align="left" index={0}
      >
        <MinecraftBlock type="obsidian" size={30} style={{ left: '80%', top: '20%' }} speed={12} />
        <MinecraftBlock type="obsidian" size={22} style={{ left: '88%', top: '65%' }} speed={9} />
      </StoryChapter>

      {/* Chapter 2 — Storm (rain + 2D CSS trees) */}
      <StoryChapter
        id="story-2" label="CHAPTER II" title="THE STORM"
        lines={["Deadlines crash like thunder.", "Bugs rain down. But shelter exists."]}
        align="right" index={1}
      >
        <RainEffect intensity={100} />
        <ThunderFlash />
        {/* 2D MC trees — bird hides under these */}
        <MinecraftTree
          variant="oak" size={1.2} glow
          style={{ left: '3%', bottom: '0%', zIndex: 1 }}
        />
        <MinecraftTree
          variant="dark_oak" size={0.9}
          style={{ left: '20%', bottom: '0%', zIndex: 1, transform: 'scaleX(-1)' }}
        />
        <MinecraftBlock type="netherrack" size={20} style={{ left: '5%', top: '15%' }} speed={14} />
      </StoryChapter>

      {/* Chapter 3 — Light */}
      <StoryChapter
        id="story-3" label="CHAPTER III" title="FIRST LIGHT"
        lines={["The rain fades. A warm glow appears.", "You're not alone anymore."]}
        align="left" index={2}
      >
        <PixelSun opacity={0.8} />
        <MinecraftTree
          variant="birch" size={0.85} glow
          style={{ right: '5%', bottom: '0%', zIndex: 1 }}
        />
        <MinecraftBlock type="diamond" size={22} style={{ left: '85%', top: '30%' }} speed={10} />
        <MinecraftBlock type="gold" size={18} style={{ left: '90%', top: '60%' }} speed={13} />
      </StoryChapter>

      {/* Chapter 4 — Phoenix Rises */}
      <StoryChapter
        id="story-4" label="CHAPTER IV" title="THE PHOENIX RISES"
        lines={["Wings spread. Fire ignites.", "This is where your story begins."]}
        align="right" index={3}
      >
        <PixelSun opacity={1} />
        <MinecraftBlock type="gold" size={25} style={{ left: '8%', top: '18%' }} speed={9} />
        <MinecraftBlock type="diamond" size={20} style={{ left: '12%', top: '65%' }} speed={12} />
      </StoryChapter>
    </>
  );
}
