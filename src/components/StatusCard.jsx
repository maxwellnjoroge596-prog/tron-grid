import React from 'react';

const StatusCard = ({ icon: Icon, label, value, color, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className={`relative p-4 border border-white/10 bg-black/40 rounded-xl backdrop-blur-sm cursor-pointer hover:bg-white/5 transition-all group overflow-hidden`}
    >
      {/* Background Icon Watermark */}
      <div className={`absolute top-0 right-0 p-2 opacity-20 group-hover:opacity-100 transition-opacity ${color}`}>
        <Icon size={40} />
      </div>
      
      <div className="relative z-10 flex items-center gap-3">
        <div className={`p-2 rounded-lg bg-white/5 ${color}`}>
          <Icon size={20} />
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-widest opacity-60 font-bold">{label}</div>
          <div className={`text-xl font-mono font-bold ${color} drop-shadow-[0_0_5px_rgba(255,255,255,0.5)]`}>
            {value}
          </div>
        </div>
      </div>
      
      {/* Tech Corner Decoration */}
      <div className={`absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 rounded-br-xl opacity-30 group-hover:opacity-100 transition-all ${color.replace('text-', 'border-')}`} />
    </div>
  );
};

export default StatusCard;