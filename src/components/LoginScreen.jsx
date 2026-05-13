import React, { useState, useEffect } from 'react';
import { ShieldAlert, Lock, ChevronRight, Terminal } from 'lucide-react';

export default function LoginScreen({ onLogin }) {
  const [pass, setPass] = useState('');
  const [booting, setBooting] = useState(true);
  const [bootLogs, setBootLogs] = useState([]);
  const [error, setError] = useState(false); // New Error State

  // --- 1. BOOT SEQUENCE ---
  useEffect(() => {
    const sysChecks = [
      "INITIALIZING_KERNEL_v4.2.2...",
      "LOADING_MEMORY_MODULES... [OK]",
      "VERIFYING_BIOS_SIGNATURE... [MATCHED]",
      "DETECTING_HARDWARE: [CPU: NEURAL_ENGINE]... [OK]",
      "ESTABLISHING_SECURE_UPLINK (STARLINK)... [CONNECTED]",
      "MOUNTING_VIRTUAL_DRIVES (AES-256)... [MOUNTED]",
      "CHECKING_PERIPHERALS... [KEYBOARD_DETECTED]",
      "DECRYPTING_USER_INTERFACE...",
      "SYSTEM_READY."
    ];

    let delay = 0;
    sysChecks.forEach((line, index) => {
      delay += Math.random() * 300 + 100;
      setTimeout(() => {
        setBootLogs(prev => [...prev, line]);
        if (index === sysChecks.length - 1) {
          setTimeout(() => setBooting(false), 800);
        }
      }, delay);
    });
  }, []);

  // --- 2. SECURE LOGIN HANDLER ---
  const handleStart = (e) => {
    e.preventDefault();
    
    // THE SECURITY CHECK
    // Passwords accepted: "max", "admin", "1234"
    if (pass.toLowerCase() === 'max' || pass.toLowerCase() === 'admin' || pass === '1234') {
      const unlockAudio = new Audio('/keypress.mp3');
      unlockAudio.play().catch(() => {});
      onLogin(); // Access Granted
    } else {
      // Access Denied Animation
      setError(true);
      setPass(''); // Clear input
      setTimeout(() => setError(false), 500); // Reset error state
    }
  };

  // --- RENDER PHASE 1: BLACK TERMINAL ---
  if (booting) {
    return (
      <div className="min-h-screen bg-black font-mono text-xs p-6 md:p-12 flex flex-col justify-end">
        <div className="max-w-2xl w-full mx-auto space-y-1">
          {bootLogs.map((log, i) => (
            <div key={i} className={`${i === bootLogs.length - 1 ? 'text-white font-bold' : 'text-green-500/80'}`}>
              <span className="opacity-40 mr-3">[{new Date().toLocaleTimeString()}]</span>
              <span className="tracking-wider">{log}</span>
            </div>
          ))}
          <div className="w-2 h-4 bg-green-500 animate-pulse mt-2" />
        </div>
      </div>
    );
  }

  // --- RENDER PHASE 2: LOGIN FORM ---
  return (
    <div className="min-h-screen bg-[#00050a] flex items-center justify-center font-mono p-4 relative overflow-hidden animate-in fade-in duration-1000">
      
      <div className="absolute inset-0 opacity-20 pointer-events-none" 
           style={{ backgroundImage: `linear-gradient(#06b6d4 1px, transparent 1px), linear-gradient(90deg, #06b6d4 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />

      <div className="relative z-10 w-full max-w-md">
        <div className="glass border border-cyan-500/30 p-8 rounded-3xl backdrop-blur-xl shadow-[0_0_50px_rgba(6,182,212,0.15)]">
          
          <div className="flex flex-col items-center mb-8">
            <div className={`p-4 rounded-2xl mb-4 border shadow-[0_0_20px_rgba(6,182,212,0.2)] transition-colors duration-300 ${error ? 'bg-red-500/20 border-red-500 text-red-500' : 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400'}`}>
              <ShieldAlert className={`w-12 h-12 ${error ? 'animate-bounce' : ''}`} />
            </div>
            <h2 className={`${error ? 'text-red-500' : 'text-cyan-400'} tracking-[0.4em] text-sm font-black uppercase transition-colors`}>
              {error ? "ACCESS_DENIED" : "Max_OS_v4.2"}
            </h2>
            <p className="text-[9px] text-cyan-600 mt-2 tracking-widest uppercase font-bold">Secure_Gateway_Active</p>
          </div>

          <form onSubmit={handleStart} className="space-y-4">
            <div className={`relative group transition-all duration-300 ${error ? 'animate-shake' : ''}`}>
              <Lock className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors ${error ? 'text-red-500' : 'text-cyan-500/50 group-focus-within:text-cyan-400'}`} />
              <input 
                type="password" 
                placeholder={error ? "INVALID_PASSCODE" : "ENTER_PASSWORD"} 
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                className={`w-full bg-black/60 border p-4 pl-12 rounded-xl outline-none transition-all font-bold tracking-widest
                  ${error 
                    ? 'border-red-500 text-red-500 placeholder:text-red-500/50 focus:border-red-500' 
                    : 'border-cyan-500/30 text-cyan-400 placeholder:text-cyan-800/50 focus:border-cyan-400'
                  }`}
                autoFocus
              />
            </div>
            
            <button 
              type="submit"
              className={`w-full font-black py-4 rounded-xl transition-all active:scale-95 flex items-center justify-center gap-2 group shadow-lg 
                ${error 
                  ? 'bg-red-600 hover:bg-red-500 text-white shadow-red-500/20' 
                  : 'bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 text-black shadow-cyan-500/20'
                }`}
            >
              {error ? "RETRY AUTHORIZATION" : "INITIALIZE SYSTEM"}
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="mt-8 flex justify-between items-center text-[8px] text-slate-500 tracking-widest uppercase font-bold border-t border-white/5 pt-4">
            <span className="flex items-center gap-1"><Terminal className="w-3 h-3" /> Node: JKUAT_254</span>
            <span className="text-cyan-500/50">Hint: "max"</span>
          </div>
        </div>
      </div>
      
      {/* Shake Animation Style */}
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        .animate-shake { animation: shake 0.2s ease-in-out 0 infinite; }
      `}</style>
    </div>
  );
}