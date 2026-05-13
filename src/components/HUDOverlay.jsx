import React from 'react';

const HUDOverlay = ({ isAres }) => {
  const color = isAres ? "stroke-red-800" : "stroke-cyan-900";

  return (
    <div className="fixed inset-0 pointer-events-none z-0 p-4 hidden md:block">
      <svg className="w-full h-full opacity-30">
        <path d="M 2 100 V 2 H 100" fill="none" className={color} strokeWidth="2" />
        <path d="M calc(100% - 100px) 2 H calc(100% - 2) V 100" fill="none" className={color} strokeWidth="2" />
        <path d="M 2 calc(100% - 100px) V calc(100% - 2) H 100" fill="none" className={color} strokeWidth="2" />
        <path d="M calc(100% - 100px) calc(100% - 2) H calc(100% - 2) V calc(100% - 100px)" fill="none" className={color} strokeWidth="2" />
      </svg>
    </div>
  );
};

export default HUDOverlay;