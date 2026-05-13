import React, { useState, useEffect, useRef } from 'react';

export default function SystemLog({ logs, onCommand, isAres }) {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);
  
  // 1. SETUP THE AUDIO ENGINE
  // Make sure you have 'keypress.mp3' in your public folder!
  const audioRef = useRef(new Audio('/keypress.mp3'));

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [logs]);

  // 2. THE SOUND TRIGGER
  const handleKeyDown = (e) => {
    // Play sound for letters, numbers, enter, and backspace
    if (e.key.length === 1 || e.key === 'Backspace' || e.key === 'Enter') {
      const sound = audioRef.current;
      sound.currentTime = 0; // Reset sound so it can play fast
      sound.volume = 0.5;    // Adjust volume (0.0 to 1.0)
      sound.play().catch((err) => console.warn("Audio blocked:", err));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    onCommand(input);
    setInput('');
  };

  return (
    <div className={`flex flex-col h-full font-mono text-xs p-4 overflow-hidden transition-colors duration-500 ${isAres ? 'bg-red-950/10 text-red-500' : 'bg-black/20 text-cyan-400'}`}>
      
      {/* LOG OUTPUT AREA */}
      <div className="flex-1 overflow-y-auto mb-4 space-y-1 scrollbar-hide">
        {logs.slice().reverse().map((log, i) => (
          <div key={i} className={`break-words ${log.includes("CRITICAL") ? "text-red-500 font-bold animate-pulse" : ""}`}>
             <span className="opacity-30 mr-2">[{new Date().toLocaleTimeString()}]</span>
             {log}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* INPUT LINE */}
      <form onSubmit={handleSubmit} className={`flex items-center gap-2 border-t pt-3 ${isAres ? 'border-red-900/30' : 'border-white/10'}`}>
        <span className="font-bold animate-pulse">{isAres ? 'ARES_ROOT>' : 'MAX_ADMIN>'}</span>
        <input
          autoFocus
          type="text"
          value={input}
          onKeyDown={handleKeyDown}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 bg-transparent border-none outline-none text-white uppercase placeholder:opacity-20"
          placeholder="ENTER_COMMAND..."
        />
      </form>
    </div>
  );
}