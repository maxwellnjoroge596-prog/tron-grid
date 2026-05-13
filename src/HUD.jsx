// HUD.jsx
import React, { useState, useEffect } from 'react';
import './App.css'; // We will use the main CSS for styling

const HUD = () => {
  const [systemStatus, setSystemStatus] = useState('ONLINE');
  const [cpuLoad, setCpuLoad] = useState(12);
  const [networkSpeed, setNetworkSpeed] = useState(100);

  // Simulate live data updates (The "Distinction" touch)
  useEffect(() => {
    const interval = setInterval(() => {
      setCpuLoad(Math.floor(Math.random() * 30) + 10); // Random CPU between 10-40%
      setNetworkSpeed(Math.floor(Math.random() * 50) + 800); // Random speed
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hud-container">
      {/* Top Header Bar */}
      <div className="hud-header">
        <div className="hud-title">TRON // MAIN_NET // NODE_01</div>
        <div className="hud-clock">{new Date().toLocaleTimeString()}</div>
      </div>

      {/* Left Sidebar - System Stats */}
      <div className="hud-sidebar-left">
        <div className="hud-panel">
          <h3>SYSTEM DIAGNOSTICS</h3>
          <div className="stat-row">
            <span>STATUS:</span>
            <span className="status-ok">{systemStatus}</span>
          </div>
          <div className="stat-row">
            <span>CORE TEMP:</span>
            <span>45°C</span>
          </div>
          <div className="stat-row">
            <span>UPTIME:</span>
            <span>48:12:09</span>
          </div>
        </div>

        <div className="hud-panel">
          <h3>LOAD BALANCE</h3>
          <div className="progress-bar-container">
            <span>CPU</span>
            <div className="progress-bar">
              <div className="fill" style={{ width: `${cpuLoad}%` }}></div>
            </div>
          </div>
          <div className="progress-bar-container">
            <span>MEM</span>
            <div className="progress-bar">
              <div className="fill" style={{ width: '65%' }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Sidebar - Network Data */}
      <div className="hud-sidebar-right">
        <div className="hud-panel">
          <h3>NETWORK TRAFFIC</h3>
          <div className="stat-row">
            <span>DOWN:</span>
            <span>{networkSpeed} MB/s</span>
          </div>
          <div className="stat-row">
            <span>UP:</span>
            <span>450 MB/s</span>
          </div>
          <div className="data-stream">
            <p>{`> PACKET_LOSS: 0.00%`}</p>
            <p>{`> LATENCY: 12ms`}</p>
            <p>{`> ENCRYPTION: AES-256`}</p>
          </div>
        </div>
        
        <div className="hud-panel">
          <button className="tron-btn" onClick={() => alert("System Scan Initiated")}>
            INITIATE SCAN
          </button>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="hud-footer">
        <div className="footer-ticker">
          SYSTEM SECURE | FIREWALL ACTIVE | USER: ADMIN | CONNECTED TO: NAIROBI_SERVER_4
        </div>
      </div>
    </div>
  );
};

export default HUD;