import React from 'react';

/*
 * MinecraftTree — Pure CSS 2D pixel-art Minecraft oak tree
 * Flat, visible, and stylized to match the MC aesthetic.
 * Props:
 *   size: scale factor (1 = ~180px tall, default 1)
 *   style: extra wrapper styles (position, top, left, etc.)
 *   variant: 'oak' | 'dark_oak' | 'birch' — color scheme
 *   glow: boolean — adds a subtle leaf glow (default false)
 */

const TREE_COLORS = {
  oak: {
    trunk:    '#5c3a1e',
    trunkDark:'#3d2613',
    trunkLine:'#4a2f18',
    leaf:     '#2d8a2d',
    leafDark: '#1e6b1e',
    leafLight:'#3da63d',
    leafGlow: 'rgba(50,180,50,0.25)',
  },
  dark_oak: {
    trunk:    '#4a2e14',
    trunkDark:'#2e1c0d',
    trunkLine:'#3a2410',
    leaf:     '#1a5c1a',
    leafDark: '#0e3d0e',
    leafLight:'#287828',
    leafGlow: 'rgba(30,120,30,0.3)',
  },
  birch: {
    trunk:    '#d4cdb8',
    trunkDark:'#8a8573',
    trunkLine:'#333',
    leaf:     '#4a9e3a',
    leafDark: '#357a28',
    leafLight:'#5cb84a',
    leafGlow: 'rgba(80,200,60,0.25)',
  },
};

export default function MinecraftTree({ size = 1, style = {}, variant = 'oak', glow = false }) {
  const c = TREE_COLORS[variant] || TREE_COLORS.oak;
  const px = (v) => v * size;

  // Pixel block helper
  const Block = ({ x, y, w, h, color, extra = {} }) => (
    <div style={{
      position: 'absolute',
      left: px(x), top: px(y),
      width: px(w), height: px(h),
      background: color,
      imageRendering: 'pixelated',
      ...extra,
    }} />
  );

  // Tree dimensions: trunk is 2 blocks wide at center, leaves form a cross shape
  // Total canvas: ~14 blocks wide x ~18 blocks tall
  const bk = 10; // block size in px (before scaling)
  const totalW = 14 * bk;
  const totalH = 18 * bk;

  return (
    <div style={{
      position: 'absolute',
      width: px(totalW),
      height: px(totalH),
      pointerEvents: 'none',
      ...(glow ? { filter: `drop-shadow(0 0 ${px(15)}px ${c.leafGlow})` } : {}),
      ...style,
    }}>
      {/* ── Trunk (2 blocks wide, 5 blocks tall) ── */}
      <Block x={6*bk} y={13*bk} w={2*bk} h={5*bk} color={c.trunk} />
      {/* Trunk dark side */}
      <Block x={7*bk} y={13*bk} w={bk} h={5*bk} color={c.trunkDark} />
      {/* Trunk bark lines */}
      <Block x={6*bk} y={14*bk} w={2*bk} h={1} color={c.trunkLine} />
      <Block x={6*bk} y={15.5*bk} w={2*bk} h={1} color={c.trunkLine} />
      <Block x={6*bk} y={17*bk} w={2*bk} h={1} color={c.trunkLine} />

      {/* ── Leaves — layered cross pattern ── */}
      {/* Top crown row: 4 blocks */}
      <Block x={5*bk} y={0} w={4*bk} h={2*bk} color={c.leaf} />
      <Block x={5*bk} y={0} w={4*bk} h={bk} color={c.leafLight}
             extra={{ opacity: 0.5 }} />

      {/* Second row: 8 blocks wide */}
      <Block x={3*bk} y={2*bk} w={8*bk} h={3*bk} color={c.leaf} />
      {/* Light highlight on top-left */}
      <Block x={3*bk} y={2*bk} w={4*bk} h={bk} color={c.leafLight}
             extra={{ opacity: 0.4 }} />

      {/* Main canopy: full width 12 blocks */}
      <Block x={1*bk} y={5*bk} w={12*bk} h={4*bk} color={c.leaf} />
      {/* Dark shading on bottom-right */}
      <Block x={7*bk} y={7*bk} w={6*bk} h={2*bk} color={c.leafDark}
             extra={{ opacity: 0.6 }} />
      {/* Light patches */}
      <Block x={2*bk} y={5*bk} w={3*bk} h={2*bk} color={c.leafLight}
             extra={{ opacity: 0.35 }} />

      {/* Lower canopy: 10 blocks wide */}
      <Block x={2*bk} y={9*bk} w={10*bk} h={3*bk} color={c.leaf} />
      <Block x={8*bk} y={10*bk} w={4*bk} h={2*bk} color={c.leafDark}
             extra={{ opacity: 0.5 }} />

      {/* Bottom leaf fringe */}
      <Block x={3*bk} y={12*bk} w={8*bk} h={bk} color={c.leafDark}
             extra={{ opacity: 0.7 }} />

      {/* Pixel-grid overlay on leaves for MC texture feel */}
      <div style={{
        position: 'absolute',
        left: px(bk), top: 0,
        width: px(12*bk), height: px(13*bk),
        backgroundImage: `
          linear-gradient(rgba(0,0,0,0.06) ${px(bk/2)}px, transparent ${px(bk/2)}px),
          linear-gradient(90deg, rgba(0,0,0,0.06) ${px(bk/2)}px, transparent ${px(bk/2)}px)
        `,
        backgroundSize: `${px(bk)}px ${px(bk)}px`,
        pointerEvents: 'none',
      }} />
    </div>
  );
}
