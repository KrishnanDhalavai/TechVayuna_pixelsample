import React, { useMemo } from 'react';

export default function Embers({ count = 14 }) {
  const embers = useMemo(() => Array.from({ length: count }, (_, i) => ({
    id: i,
    left:  `${Math.random() * 100}%`,
    size:  Math.random() * 5 + 2,
    dur:   `${Math.random() * 5 + 5}s`,
    delay: `${Math.random() * 6}s`,
    drift: `${(Math.random() - 0.5) * 80}px`,
  })), [count]);

  return (
    <div style={{ position:'absolute', inset:0, pointerEvents:'none', overflow:'hidden', zIndex:0 }}>
      {embers.map(e => (
        <div key={e.id} style={{
          position: 'absolute',
          bottom: -10,
          left: e.left,
          width: e.size,
          height: e.size,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,80,0,.95) 0%, transparent 70%)',
          opacity: 0,
          animation: `ember-rise ${e.dur} ease-in infinite`,
          animationDelay: e.delay,
          '--drift': e.drift,
        }} />
      ))}
    </div>
  );
}
