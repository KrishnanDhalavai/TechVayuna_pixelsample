import React from 'react';

/*
 * MinecraftBlock — Pure CSS 3D rotating cube
 * Props:
 *   type: 'obsidian' | 'redstone' | 'netherrack' | 'diamond' | 'gold'
 *   size: number (px, default 40)
 *   style: extra wrapper styles (position, top, left, etc.)
 *   speed: rotation duration in seconds (default 8)
 */

const BLOCK_COLORS = {
  obsidian: {
    top:    '#1a1a2e',
    front:  '#0d0d1a',
    right:  '#141428',
    glow:   'rgba(80, 40, 120, 0.3)',
  },
  redstone: {
    top:    '#ff3333',
    front:  '#cc1111',
    right:  '#990000',
    glow:   'rgba(255, 51, 51, 0.5)',
  },
  netherrack: {
    top:    '#6b2a2a',
    front:  '#4a1a1a',
    right:  '#3a1010',
    glow:   'rgba(180, 50, 20, 0.4)',
  },
  diamond: {
    top:    '#55ffdd',
    front:  '#33ddbb',
    right:  '#22aa88',
    glow:   'rgba(85, 255, 221, 0.4)',
  },
  gold: {
    top:    '#ffcc00',
    front:  '#ddaa00',
    right:  '#bb8800',
    glow:   'rgba(255, 204, 0, 0.4)',
  },
};

export default function MinecraftBlock({ type = 'redstone', size = 40, style = {}, speed = 8 }) {
  const c = BLOCK_COLORS[type] || BLOCK_COLORS.redstone;
  const half = size / 2;

  const faceBase = {
    position: 'absolute',
    width: size,
    height: size,
    border: '1px solid rgba(0,0,0,0.4)',
    imageRendering: 'pixelated',
  };

  // Pixel-art "ore" dots on the block faces
  const oreDots = type === 'redstone' || type === 'diamond' ? (
    <>
      <div style={{ position:'absolute', top:'20%', left:'25%', width:'15%', height:'15%', background: type === 'diamond' ? '#aaffee' : '#ff6666', opacity: 0.7 }} />
      <div style={{ position:'absolute', top:'55%', left:'60%', width:'12%', height:'12%', background: type === 'diamond' ? '#aaffee' : '#ff6666', opacity: 0.5 }} />
      <div style={{ position:'absolute', top:'35%', left:'45%', width:'10%', height:'10%', background: type === 'diamond' ? '#ccffee' : '#ff9999', opacity: 0.6 }} />
    </>
  ) : null;

  return (
    <div style={{
      width: size,
      height: size,
      position: 'absolute',
      transformStyle: 'preserve-3d',
      animation: `block-rotate ${speed}s linear infinite`,
      filter: `drop-shadow(0 0 ${size/3}px ${c.glow})`,
      ...style,
    }}>
      {/* Front */}
      <div style={{
        ...faceBase,
        background: c.front,
        transform: `translateZ(${half}px)`,
      }}>
        {oreDots}
        {/* Pixel grid overlay */}
        <div style={{
          position:'absolute', inset:0,
          backgroundImage: 'linear-gradient(rgba(0,0,0,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.08) 1px, transparent 1px)',
          backgroundSize: `${size/4}px ${size/4}px`,
        }} />
      </div>
      {/* Back */}
      <div style={{
        ...faceBase,
        background: c.front,
        transform: `rotateY(180deg) translateZ(${half}px)`,
      }} />
      {/* Right */}
      <div style={{
        ...faceBase,
        background: c.right,
        transform: `rotateY(90deg) translateZ(${half}px)`,
      }}>
        <div style={{
          position:'absolute', inset:0,
          backgroundImage: 'linear-gradient(rgba(0,0,0,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.08) 1px, transparent 1px)',
          backgroundSize: `${size/4}px ${size/4}px`,
        }} />
      </div>
      {/* Left */}
      <div style={{
        ...faceBase,
        background: c.right,
        transform: `rotateY(-90deg) translateZ(${half}px)`,
      }} />
      {/* Top */}
      <div style={{
        ...faceBase,
        background: c.top,
        transform: `rotateX(90deg) translateZ(${half}px)`,
      }}>
        <div style={{
          position:'absolute', inset:0,
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: `${size/4}px ${size/4}px`,
        }} />
      </div>
      {/* Bottom */}
      <div style={{
        ...faceBase,
        background: c.right,
        transform: `rotateX(-90deg) translateZ(${half}px)`,
      }} />
    </div>
  );
}
