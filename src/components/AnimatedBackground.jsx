import { useEffect, useRef } from 'react';

const shapes = [
  { type: 'circle', size: 80,  color: 'rgba(77,124,254,0.12)',  delay: 0,   duration: 18 },
  { type: 'hex',    size: 60,  color: 'rgba(0,212,232,0.08)',   delay: 3,   duration: 22 },
  { type: 'ring',   size: 100, color: 'rgba(240,192,64,0.06)',  delay: 6,   duration: 28 },
  { type: 'circle', size: 40,  color: 'rgba(77,124,254,0.15)',  delay: 9,   duration: 16 },
  { type: 'triangle',size:50,  color: 'rgba(0,212,232,0.1)',    delay: 12,  duration: 20 },
  { type: 'hex',    size: 90,  color: 'rgba(26,63,212,0.1)',    delay: 15,  duration: 25 },
  { type: 'ring',   size: 70,  color: 'rgba(77,124,254,0.08)',  delay: 2,   duration: 30 },
  { type: 'circle', size: 55,  color: 'rgba(57,217,138,0.06)',  delay: 8,   duration: 19 },
  { type: 'triangle',size:65,  color: 'rgba(240,192,64,0.07)',  delay: 5,   duration: 24 },
  { type: 'hex',    size: 45,  color: 'rgba(0,212,232,0.12)',   delay: 11,  duration: 17 },
  { type: 'circle', size: 120, color: 'rgba(26,63,212,0.07)',   delay: 7,   duration: 35 },
  { type: 'ring',   size: 55,  color: 'rgba(240,192,64,0.08)',  delay: 14,  duration: 21 },
];

const particles = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  delay: Math.random() * 5,
  duration: 2 + Math.random() * 3,
  color: i % 3 === 0 ? 'rgba(77,124,254,0.6)' : i % 3 === 1 ? 'rgba(0,212,232,0.5)' : 'rgba(240,192,64,0.4)',
}));

function getClipPath(type) {
  if (type === 'hex')      return 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)';
  if (type === 'triangle') return 'polygon(50% 0%, 100% 100%, 0% 100%)';
  return 'none';
}

function getBorderRadius(type) {
  if (type === 'circle' || type === 'ring') return '50%';
  return '0';
}

function getBorder(type, color) {
  if (type === 'ring') return `2px solid ${color.replace('0.06', '0.4').replace('0.08', '0.4')}`;
  return 'none';
}

export default function AnimatedBackground() {
  return (
    <div className="bg-canvas" aria-hidden="true">
      {/* Gradient mesh */}
      <div className="bg-gradient-mesh" />

      {/* Subtle grid */}
      <div className="bg-grid" />

      {/* Floating shapes */}
      {shapes.map((shape, i) => (
        <div
          key={i}
          className="float-shape"
          style={{
            width: shape.size,
            height: shape.size,
            background: shape.type !== 'ring' ? shape.color : 'transparent',
            border: getBorder(shape.type, shape.color),
            clipPath: getClipPath(shape.type),
            borderRadius: getBorderRadius(shape.type),
            left: `${5 + (i * 8.5) % 90}%`,
            animationDelay: `${shape.delay}s`,
            animationDuration: `${shape.duration}s`,
            filter: 'blur(0.5px)',
          }}
        />
      ))}

      {/* Particles */}
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            background: p.color,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}

      {/* Accent glow orbs */}
      <div style={{
        position: 'absolute',
        width: 400, height: 400,
        background: 'radial-gradient(circle, rgba(26,63,212,0.12) 0%, transparent 70%)',
        top: '10%', left: '-5%',
        borderRadius: '50%',
        filter: 'blur(40px)',
        animation: 'float-y 8s ease-in-out infinite',
      }} />
      <div style={{
        position: 'absolute',
        width: 350, height: 350,
        background: 'radial-gradient(circle, rgba(0,212,232,0.08) 0%, transparent 70%)',
        bottom: '15%', right: '-3%',
        borderRadius: '50%',
        filter: 'blur(40px)',
        animation: 'float-y 10s ease-in-out infinite reverse',
      }} />
      <div style={{
        position: 'absolute',
        width: 250, height: 250,
        background: 'radial-gradient(circle, rgba(240,192,64,0.06) 0%, transparent 70%)',
        top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        borderRadius: '50%',
        filter: 'blur(60px)',
      }} />
    </div>
  );
}