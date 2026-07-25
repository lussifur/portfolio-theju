import React from 'react';

export const BackgroundGlow: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Dark Ambient Grid */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(251, 191, 36, 0.4) 1px, transparent 0)`,
          backgroundSize: '32px 32px'
        }}
      />

      {/* Top Right Amber Glow */}
      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[140px]" />

      {/* Center Left Gold Glow */}
      <div className="absolute top-1/3 -left-40 w-[450px] h-[450px] bg-amber-600/10 rounded-full blur-[150px]" />

      {/* Bottom Right Warm Ambient */}
      <div className="absolute bottom-20 -right-20 w-[600px] h-[600px] bg-yellow-500/5 rounded-full blur-[160px]" />

      {/* Subtle Noise / Grain Effect */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />
    </div>
  );
};
