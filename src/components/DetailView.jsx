import React from 'react';
import { X } from 'lucide-react';

const DetailView = ({ type, stats, isAres, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className={`w-full max-w-lg border ${isAres ? 'border-red-500 bg-red-950/90' : 'border-cyan-500 bg-cyan-950/90'} rounded-2xl p-6 relative shadow-2xl`}>
        
        <button onClick={onClose} className="absolute top-4 right-4 opacity-50 hover:opacity-100">
          <X />
        </button>

        <h2 className="text-xl font-black uppercase mb-4 tracking-widest">{type} // DIAGNOSTICS</h2>
        
        <div className="space-y-4 font-mono text-sm">
          <div className="flex justify-between border-b border-white/10 pb-2 opacity-50">
            <span>METRIC</span>
            <span>VALUE</span>
          </div>
          
          {type === 'energy' ? (
             <>
               <div className="flex justify-between"><span>BATTERY</span> <span>{stats.power}%</span></div>
               <div className="flex justify-between"><span>STATUS</span> <span>DISCHARGING</span></div>
             </>
          ) : (
             <div className="p-4 bg-black/20 text-center opacity-70">DATA STREAM ENCRYPTED</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DetailView;