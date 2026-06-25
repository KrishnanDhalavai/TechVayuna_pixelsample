import React, { useRef, useEffect, useState, useCallback } from 'react';
import gsap from 'gsap';

/*
 * GlobalPhoenix — The bird companion through the story
 * ─────────────────────────────────────────────────────
 * FLOW:
 *   hero       → hidden above screen
 *   story-1    → drops in, visible, right side
 *   story-2    → flies to left (under trees)
 *   story-3    → flies to right (seeing sun)
 *   story-4    → flies to left
 *   transform  → flies to FIXED CENTER, grows 3×, morphs into logo
 *
 * KEY FIX: The bird stays at opacity:1 once it appears.
 * It NEVER fades between sections. It only fades during the final transformation.
 */

const WAYPOINTS = [
  { x: 50,  y: -15 },  // 0 hero       – above screen
  { x: 65,  y: 35  },  // 1 story-1    – right side
  { x: 14,  y: 55  },  // 2 story-2    – under trees, left
  { x: 70,  y: 35  },  // 3 story-3    – right, seeing sun
  { x: 30,  y: 35  },  // 4 story-4    – left side
  { x: 50,  y: 50  },  // 5 transform  – dead center
];

const SECTIONS = ['hero', 'story-1', 'story-2', 'story-3', 'story-4', 'transform'];

const SECTION_FRAMES = [
  [2, 3, 4],                    // hero
  [0, 1, 2],                    // story-1: gentle
  [5, 6],                       // story-2: huddled
  [3, 4, 5, 6],                 // story-3: perking up
  [0, 1, 2, 3],                 // story-4: energized
  [0, 1, 2, 3, 4, 5, 6, 7, 8], // transform: full burst
];

export default function GlobalPhoenix({ scrollRef }) {
  const wrapRef = useRef(null);
  const imgRef  = useRef(null);
  const logoRef = useRef(null);

  const [currentFrame, setCurrentFrame] = useState(0);
  const [gone, setGone] = useState(false);
  const appearedRef = useRef(false);
  const transformedRef = useRef(false);
  const animTimerRef = useRef(null);
  const lastIdxRef = useRef(-1);

  // Frame cycling
  const startCycle = useCallback((frameSet, fps = 10) => {
    clearInterval(animTimerRef.current);
    let i = 0;
    animTimerRef.current = setInterval(() => {
      i = (i + 1) % frameSet.length;
      setCurrentFrame(frameSet[i]);
    }, 1000 / fps);
  }, []);

  // Fly to a waypoint
  const flyTo = useCallback((idx) => {
    if (!wrapRef.current || transformedRef.current) return;
    const wp = WAYPOINTS[Math.min(idx, WAYPOINTS.length - 1)];
    const prevWp = WAYPOINTS[Math.max(0, lastIdxRef.current)] || WAYPOINTS[0];
    lastIdxRef.current = idx;

    // First appearance: drop in dramatically
    if (!appearedRef.current && idx >= 1) {
      appearedRef.current = true;
      gsap.set(wrapRef.current, { opacity: 1 });
      gsap.to(wrapRef.current, {
        left: `${wp.x}%`, top: `${wp.y}%`,
        duration: 1.2, ease: 'power2.out',
      });
      startCycle(SECTION_FRAMES[idx], 12);
      return;
    }

    // Normal flight with arc
    const midX = (prevWp.x + wp.x) / 2;
    const midY = Math.max(15, Math.min(prevWp.y, wp.y) - 12);
    const tl = gsap.timeline();
    tl.to(wrapRef.current, { left: `${midX}%`, top: `${midY}%`, duration: 0.6, ease: 'power1.out' });
    tl.to(wrapRef.current, { left: `${wp.x}%`, top: `${wp.y}%`, duration: 0.6, ease: 'power1.in' });

    // Flip direction
    if (imgRef.current) {
      gsap.to(imgRef.current, { scaleX: wp.x > prevWp.x ? 1 : -1, duration: 0.3 });
    }

    startCycle(SECTION_FRAMES[idx] || SECTION_FRAMES[0]);
  }, [startCycle]);

  // THE TRANSFORMATION — unmissable, fixed center
  const doTransform = useCallback(() => {
    if (transformedRef.current) return;
    transformedRef.current = true;
    clearInterval(animTimerRef.current);

    // Rapid burst
    startCycle(SECTION_FRAMES[5], 20);

    const tl = gsap.timeline();

    // Step 1: Fly to exact viewport center and grow BIG
    tl.to(wrapRef.current, {
      left: '50%', top: '50%',
      scale: 2.8,
      duration: 1.5,
      ease: 'power2.inOut',
    });

    // Step 2: Bird fades out
    tl.to(imgRef.current, {
      opacity: 0,
      duration: 0.6,
      ease: 'power2.in',
    }, '-=0.5');

    // Step 3: Logo fades in at the same spot
    tl.to(logoRef.current, {
      opacity: 1,
      duration: 1.0,
      ease: 'power2.out',
    }, '-=0.3');

    // Step 4: Hold for a beat
    tl.to({}, { duration: 1.5 });

    // Step 5: Fade out floating version, show static one in section
    tl.to(wrapRef.current, {
      opacity: 0,
      duration: 1.0,
      ease: 'power2.in',
    });

    tl.call(() => {
      clearInterval(animTimerRef.current);
      setGone(true);
      // Show the static logo in the transform section
      const el = document.querySelector('.static-logo');
      if (el) {
        el.style.opacity = '1';
        el.style.animation = 'logo-pulse 3s ease-in-out infinite';
      }
    });
  }, [startCycle]);

  // Observer
  useEffect(() => {
    const container = scrollRef?.current;
    if (!container) return;

    gsap.set(wrapRef.current, {
      left: '50%', top: '-15%',
      xPercent: -50, yPercent: -50,
      opacity: 0,
    });

    startCycle(SECTION_FRAMES[0]);

    const sectionEls = SECTIONS.map(id => container.querySelector(`#${id}`)).filter(Boolean);

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting || entry.intersectionRatio < 0.4) continue;
        const idx = sectionEls.indexOf(entry.target);
        if (idx < 0 || idx === lastIdxRef.current) continue;

        if (idx === 5) {
          // Transform section reached!
          doTransform();
          observer.disconnect();
        } else {
          flyTo(idx);
        }
      }
    }, { root: container, threshold: 0.4 });

    sectionEls.forEach(s => observer.observe(s));

    return () => {
      observer.disconnect();
      clearInterval(animTimerRef.current);
    };
  }, [scrollRef, flyTo, doTransform, startCycle]);

  if (gone) return null;

  const frameSrc = `/frames/f${currentFrame + 1}.png`;

  return (
    <div ref={wrapRef} style={{
      position: 'fixed',
      zIndex: 600,
      pointerEvents: 'none',
      willChange: 'transform, left, top',
    }}>
      <img
        ref={imgRef}
        src={frameSrc}
        alt="Phoenix"
        draggable={false}
        style={{
          width: 140,
          height: 'auto',
          imageRendering: 'pixelated',
          display: 'block',
          filter: [
            'brightness(1.35)', 'saturate(1.6)', 'contrast(1.1)',
            'drop-shadow(0 0 8px rgba(255,200,50,1))',
            'drop-shadow(0 0 18px rgba(255,120,0,.95))',
            'drop-shadow(0 0 35px rgba(255,60,0,.7))',
            'drop-shadow(0 0 60px rgba(200,30,0,.4))',
          ].join(' '),
        }}
      />
      {/* Logo overlay — crossfades in during transformation */}
      <img
        ref={logoRef}
        src="/frames/logo.png"
        alt="Tech Vayuna"
        draggable={false}
        style={{
          position: 'absolute',
          top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 280,
          height: 'auto',
          mixBlendMode: 'screen',
          imageRendering: 'pixelated',
          opacity: 0,
          filter: [
            'drop-shadow(0 0 18px rgba(255,80,0,.7))',
            'drop-shadow(0 0 50px rgba(180,0,0,.4))',
            'brightness(1.1)',
          ].join(' '),
        }}
      />
    </div>
  );
}
