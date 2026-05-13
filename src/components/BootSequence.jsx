import React, { useState, useEffect } from 'react';
import { TypeAnimation } from 'react-type-animation';
import { playSound } from '../utils/SoundManager';

const BootSequence = ({ onComplete }) => {
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    playSound.boot(); // Play power-up sound on mount
  }, []);

  return (
    <div className="fixed inset-0 bg-black text-green-500 font-mono text-xs p-8 z-[100] overflow-hidden flex flex-col justify-end">
      
      {/* The scrolling Matrix code */}
      <div className="mb-4 opacity-80 leading-tight">
        <TypeAnimation
          sequence={[
            `BIOS DATE 01/12/26 15:43:22 VER 1.0.9
            CPU: JKUAT_QUANTUM_CORE_V4
            640K RAM SYSTEM  2048M BYTES EXTENDED
            ACPI: RECLAIMING MEMORY... OK
            INIT: MOUNTING FILESYSTEMS... OK
            DETECTED: LENOVO_T480 HARDWARE ABSTRACTION LAYER
            LOADING KERNEL MODULES... DONE
            NET: REGISTERING PROTOCOL FAMILY INET
            NET: REGISTERING PROTOCOL FAMILY INET6
            CRYPTO: AES_NI DETECTED. ENABLING HW ACCELERATION.
            LOADING DAEMONS...
            [ OK ] SSHD
            [ OK ] DOCKER
            [ OK ] ARES_SECURITY_DAEMON
            
            ESTABLISHING SECURE CONNECTION TO SATELLITE...
            HANDSHAKE: [====================] 100%
            
            SYSTEM READY.`,
            1000, // Wait 1s after typing finishes
            () => setShowButton(true)
          ]}
          wrapper="div"
          cursor={false}
          speed={90} // Super fast typing
          style={{ whiteSpace: 'pre-line', display: 'block' }}
        />
      </div>

      {showButton && (
        <button 
          onClick={() => {
            playSound.click();
            onComplete();
          }}
          className="mt-4 border border-green-500 text-green-500 hover:bg-green-500 hover:text-black px-8 py-2 uppercase tracking-[0.5em] font-bold animate-pulse"
        >
          Initialize Interface
        </button>
      )}

      {/* CRT Scanline Overlay just for boot */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)50%,rgba(0,0,0,0.25)50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] z-50 opacity-20" />
    </div>
  );
};

export default BootSequence;