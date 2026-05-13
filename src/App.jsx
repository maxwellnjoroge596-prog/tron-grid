import { useState, useEffect } from 'react';
import { 
  Zap, Activity, ShieldCheck, Wifi, User, 
  Crosshair, Cpu, Lock, Terminal as TermIcon,
  Radar, Mic, MicOff, Battery
} from 'lucide-react';

// Sub-components
import StatusCard from './components/StatusCard'; 
import SystemLog from './components/SystemLog'; 
import LoginScreen from './components/LoginScreen';
import DetailView from './components/DetailView';
import CyberGlobe from './components/CyberGlobe';
import HUDOverlay from './components/HUDOverlay';
import { knowledgeBase } from './data/knowledge'; 

export default function App() {
  // --- 1. CORE SYSTEM STATES ---
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeView, setActiveView] = useState(null); 
  const [isAres, setIsAres] = useState(false);
  const [isListening, setIsListening] = useState(false);
  
  // Real-time Metrics
  const [power, setPower] = useState(100);
  const [cpuLoad, setCpuLoad] = useState(12);
  const [ping, setPing] = useState(40);
  const [issPos, setIssPos] = useState({ lat: -1.0912, lng: 37.0117 }); 
  
  // Device Detection Data
  const [deviceInfo, setDeviceInfo] = useState({ 
    platform: 'SCANNING...', 
    browser: 'UNKNOWN', 
    type: 'NODE' 
  });

  // Terminal History
  const [logs, setLogs] = useState([
    "MAX_OS_v4.3_MATH_FIXED",
    "ARITHMETIC_CORE... ONLINE",
    "READY FOR COMMANDS, MAX."
  ]);

  const addLog = (msg) => setLogs(prev => [msg, ...prev]);

  // --- 2. THE MASTER ENGINE ---
  useEffect(() => {
    // A. DEVICE DETECTION
    try {
      const ua = navigator.userAgent;
      let platform = "UNKNOWN_OS";
      let browser = "UNKNOWN_BROWSER";
      let type = "DESKTOP_NODE";

      if (ua.includes("Win")) platform = "WINDOWS_NT";
      else if (ua.includes("Mac")) platform = "MACOS_X";
      else if (ua.includes("Linux")) platform = "LINUX_KERNEL";
      else if (ua.includes("Android")) { platform = "ANDROID_OS"; type = "MOBILE_NODE"; }
      else if (ua.includes("iPhone")) { platform = "IOS_SECURE"; type = "MOBILE_NODE"; }

      if (ua.includes("Chrome")) browser = "CHROME_ENGINE";
      else if (ua.includes("Firefox")) browser = "FIREFOX_GECKO";
      else if (ua.includes("Safari")) browser = "WEBKIT_safari";

      setDeviceInfo({ platform, browser, type });

      if (isLoggedIn) {
        setTimeout(() => {
          addLog(`DETECTED: INTRUSION_VIA_${type}`);
          addLog(`TARGET_OS: ${platform} // ${browser}`);
        }, 800);
      }

    } catch (e) { console.warn("Sniffer failed"); }

    // B. BATTERY API
    let batteryListener = null;
    if ('getBattery' in navigator) {
      navigator.getBattery().then(b => {
        setPower(Math.floor(b.level * 100));
        batteryListener = () => setPower(Math.floor(b.level * 100));
        b.addEventListener('levelchange', batteryListener);
      });
    }

    // C. SATELLITE TRACKING
    const trackISS = async () => {
      try {
        const res = await fetch('https://api.wheretheiss.at/v1/satellites/25544');
        const data = await res.json();
        setIssPos({ lat: data.latitude, lng: data.longitude });
      } catch (e) {}
    };
    trackISS();
    const issInterval = setInterval(trackISS, 5000);

    // D. VOICE RECOGNITION
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    let recognition = null;
    if (SpeechRecognition && isListening) {
      recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.lang = 'en-US';
      recognition.onresult = (event) => {
        try {
          const transcript = event.results[event.results.length - 1][0].transcript;
          addLog(`VOICE_IN: "${transcript.toUpperCase()}"`);
          handleCommand(transcript);
        } catch (e) {}
      };
      recognition.start();
    }

    // E. SIMULATION LOOP
    const cpuInterval = setInterval(() => {
      setCpuLoad(Math.floor(Math.random() * 15 + 5));
      setPing(Math.floor(Math.random() * 20 + 25));
    }, 3000);

    return () => {
      clearInterval(issInterval);
      clearInterval(cpuInterval);
      if (recognition) recognition.stop();
      if ('getBattery' in navigator && batteryListener) {
         navigator.getBattery().then(b => b.removeEventListener('levelchange', batteryListener));
      }
    };
  }, [isListening, isLoggedIn]);

  // --- 3. COMMAND PROCESSOR (PRIORITY MATH) ---
  const handleCommand = (cmd) => {
    const c = cmd.toLowerCase().trim();
    if (!c) return;

    // --- PRIORITY 1: MATH CHECK (Before anything else) ---
    // Checks for numbers, +, -, *, /, (, ), ., and spaces
    if (/^[0-9+\-*/().\s]+$/.test(c)) {
      try {
        // Evaluate the math safely
        const res = new Function('return ' + c)(); 
        addLog(`CALC: ${c} = ${res}`);
        return; // Stop here if it was math
      } catch (e) {
        // If math fails, continue to other commands
      }
    }

    // --- PRIORITY 2: ARES OVERRIDE ---
    if (c.includes("ares")) {
      setIsAres(true);
      addLog("CRITICAL: ARES_PROTOCOL_ENGAGED. 🔴");
      if ('vibrate' in navigator) navigator.vibrate([200, 100, 200]);
      document.body.classList.add('glitch-shake');
      setTimeout(() => document.body.classList.remove('glitch-shake'), 600);
      return;
    }
    
    // --- PRIORITY 3: SYSTEM COMMANDS ---
    if (c.includes("tron") || c.includes("reset")) {
      setIsAres(false);
      addLog("SYSTEM: REBOOTING_TO_SAFE_MODE... 🔵");
      return;
    }

    if (c === "clear") { setLogs(["TERMINAL_WIPED."]); return; }

    // --- PRIORITY 4: KNOWLEDGE BASE ---
    const foundFact = knowledgeBase.find(f => f.keywords.some(k => c.includes(k)));
    if (foundFact) { addLog(`AI: ${foundFact.answer}`); return; }

    // Fallback
    addLog(`CMD: UNKNOWN_INPUT "${c.toUpperCase()}"`);
  };

  // --- 4. RENDER UI ---
  const theme = {
    bg: isAres ? 'bg-[#0a0000]' : 'bg-[#000814]',
    accent: isAres ? 'text-red-600' : 'text-cyan-400',
    border: isAres ? 'border-red-900/40' : 'border-cyan-900/40',
    panel: isAres ? 'bg-red-950/10' : 'bg-cyan-950/10'
  };

  if (!isLoggedIn) return <LoginScreen onLogin={() => setIsLoggedIn(true)} />;

  return (
    <div className={`min-h-screen ${theme.bg} ${isAres ? 'text-red-100' : 'text-cyan-50'} font-mono overflow-hidden relative transition-all duration-1000 p-4`}>
      <HUDOverlay isAres={isAres} />
      
      <div className="fixed inset-0 z-0 opacity-10 pointer-events-none" 
           style={{ backgroundImage: `linear-gradient(${isAres ? '#ff0000' : '#00ffff'} 1px, transparent 1px), linear-gradient(90deg, ${isAres ? '#ff0000' : '#00ffff'} 1px, transparent 1px)`, backgroundSize: '50px 50px' }} />

      {/* HEADER */}
      <header className={`relative z-10 p-4 border rounded-xl backdrop-blur-md mb-6 flex justify-between items-center ${theme.border} ${theme.panel}`}>
        <div className="flex items-center gap-4">
          <Crosshair className={`w-6 h-6 ${theme.accent} animate-spin-slow`} />
          <div>
            <h1 className={`text-sm font-black tracking-[0.3em] uppercase ${theme.accent}`}>{isAres ? "Ares_v3" : "Tron_v4"}</h1>
            <div className="text-[8px] opacity-50 font-bold uppercase tracking-widest flex gap-2">
               <span>ADMIN: MAX</span>
               <span className="text-slate-500">//</span>
               <span>{deviceInfo.type}: {deviceInfo.platform}</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsListening(!isListening)}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-full border text-[9px] font-black transition-all ${isListening ? 'bg-red-600 border-red-400 animate-pulse text-white' : 'border-white/10 opacity-50'}`}
          >
            {isListening ? <Mic className="w-3 h-3" /> : <MicOff className="w-3 h-3" />}
            {isListening ? "VOICE_ON" : "VOICE_OFF"}
          </button>
          <div className={`h-8 w-[1px] bg-white/10`} />
          <User className={`w-4 h-4 ${theme.accent}`} />
        </div>
      </header>

      {/* DASHBOARD */}
      <main className="relative z-10 max-w-7xl mx-auto">
        <div className="mb-10">
          <h2 className={`text-7xl md:text-8xl font-black tracking-tighter uppercase transition-all duration-700 ${isAres ? 'text-red-600' : 'text-white'}`}>
            {isAres ? "Override" : "Monitor"}
          </h2>
          <div className={`h-1 w-32 ${isAres ? 'bg-red-600' : 'bg-cyan-500'} mt-2`} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <StatusCard icon={Battery} label="Energy" value={`${power}%`} color={isAres ? "text-red-500" : "text-yellow-400"} onClick={() => setActiveView('energy')} />
            <StatusCard icon={Cpu} label="Neural" value={`${cpuLoad}%`} color={isAres ? "text-red-500" : "text-cyan-400"} onClick={() => setActiveView('cpu')} />
            <StatusCard icon={Wifi} label="Ping" value={`${ping}ms`} color={isAres ? "text-red-500" : "text-purple-400"} onClick={() => setActiveView('network')} />
            <StatusCard icon={isAres ? Lock : ShieldCheck} label="Sec" value={isAres ? "ARMED" : "LOCKED"} color={isAres ? "text-red-600 animate-pulse" : "text-green-500"} onClick={() => setActiveView('security')} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className={`lg:col-span-2 border rounded-2xl overflow-hidden h-[400px] ${theme.border} ${theme.panel}`}>
                <div className={`p-2 border-b text-[9px] tracking-widest flex items-center gap-2 ${theme.border} bg-black/40 uppercase`}>
                   <TermIcon className="w-3 h-3" /> {deviceInfo.platform}_Terminal
                </div>
                <SystemLog logs={logs} onCommand={handleCommand} isAres={isAres} />
            </div>
            <div className="lg:col-span-1 h-[400px] flex flex-col gap-4">
                <div className={`flex-1 border rounded-2xl relative overflow-hidden ${theme.border} ${theme.panel}`}>
                   <CyberGlobe isAres={isAres} issPos={issPos} />
                </div>
                <div className={`h-24 border rounded-2xl p-4 flex items-center justify-between ${theme.border} ${theme.panel}`}>
                   <div>
                      <span className="text-[8px] opacity-40 uppercase block mb-1">Satellite_Feed</span>
                      <span className={`text-[10px] font-bold ${theme.accent} block`}>LAT: {issPos.lat.toFixed(4)}</span>
                      <span className={`text-[10px] font-bold ${theme.accent} block`}>LNG: {issPos.lng.toFixed(4)}</span>
                   </div>
                   <Radar className={`w-10 h-10 ${theme.accent} opacity-20`} />
                </div>
            </div>
        </div>

        <footer className="mt-8 flex justify-between items-center text-[8px] font-bold text-slate-600 tracking-[0.4em] uppercase">
          <div>LOC: THIKA_JKUAT // TARGET: {deviceInfo.browser}</div>
          <div className="animate-pulse">OS_CORE_STABLE // {new Date().toLocaleTimeString()}</div>
        </footer>
      </main>
      
      <div className="fixed inset-0 pointer-events-none shadow-[inset_0_0_150px_rgba(0,0,0,0.8)]" />
    </div>
  );
}