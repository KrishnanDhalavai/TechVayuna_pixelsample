import React from 'react';
import Embers from './Embers.jsx';

/*
 * TransformSection — A dedicated scroll-snap section AFTER the story.
 * When the user scrolls here, GlobalPhoenix flies to center, grows huge,
 * and morphs into the logo. This section just holds the static logo
 * (initially hidden) that stays after the bird is gone.
 */
export default function TransformSection() {
  return (
    <section
      id="transform"
      style={{
        background: 'radial-gradient(ellipse at 50% 50%, #2a1820 0%, #120c1a 70%, #0c0a14 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Embers count={25} />

      <div className="section-inner" style={{
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 5,
        position: 'relative',
      }}>
        <img
          className="static-logo"
          src="/frames/logo.png"
          alt="Tech Vayuna"
          draggable={false}
          style={{
            width: 'min(380px, 70vw)',
            height: 'auto',
            mixBlendMode: 'screen',
            imageRendering: 'pixelated',
            filter: [
              'drop-shadow(0 0 20px rgba(255,80,0,.8))',
              'drop-shadow(0 0 60px rgba(180,0,0,.5))',
              'brightness(1.1)',
            ].join(' '),
            opacity: 0,
            transition: 'opacity 1.5s ease-in-out',
          }}
        />
      </div>
    </section>
  );
}
