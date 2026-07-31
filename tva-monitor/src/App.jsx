import { useState, useEffect } from 'react';
import './App.css';

// Reusable TVA Logo Component
const TvaLogo = ({ color = "#ff4d4d", width = "24", height = "24" }) => (
  <svg width={width} height={height} viewBox="0 0 24 24" fill="none">
    <path d="M4 22V6H8V2H16V6H20V22H16V10H8V22H4Z" fill={color}/>
  </svg>
);

function App() {
  const [events, setEvents] = useState([]);
  const [status, setStatus] = useState("SACRED TIMELINE SECURE");
  const [statusClass, setStatusClass] = useState("status-secure");

  // The Fractured Timeline Data
  const universeData = [
    "1945: Steve Rogers is frozen in the Arctic ice",
    "1949 ALTERNATE: Steve Rogers arrives from the future to remain with Peggy Carter",
    "2015: The Avengers destroy Ultron and save Sokovia",
    "2015 ALTERNATE: Infinity Ultron eradicates his universe and breaches the Multiverse",
    "2024: Wanda Maximoff spontaneously generates the Westview Anomaly",
    "2024: Multiversal entities breach Earth-616; Peter Parker is erased from global memory",
    "END OF TIME: He Who Remains is killed. The Sacred Timeline fractures."
  ];

  // Automated Feed Sequence
  useEffect(() => {
    const timeouts = [];
    let delay = 0;

    universeData.forEach((event, index) => {
      const timeoutId = setTimeout(() => {
        setEvents(prev => [...prev, event]);
        
        if (index === universeData.length - 1) {
          setStatus("BRANCH VARIANCE DETECTED");
          setStatusClass("status-variance");
        }
      }, delay);
      timeouts.push(timeoutId);
      delay += 1000;
    });

    return () => {
      timeouts.forEach(clearTimeout);
    };
  }, []);

  return (
    <div className="prop-monitor-bezel">
      
      {/* Top Branding Plate */}
      <div className="top-branding">
        <TvaLogo color="#f0f0f0" width="28" height="28" />
        <span className="agency-name">TIME VARIANCE AUTHORITY</span>
      </div>

      <div className="crt-screen">
        {/* CRT Overlay Effects */}
        <div className="crt-overlay crt-scanlines"></div>
        <div className="crt-overlay crt-vignette"></div>

        {/* Header Section */}
        <div className="screen-header">
          <h2>TVA Temporal Monitor</h2>
          <h3 className={`monitor-status ${statusClass}`}>{status}</h3>
        </div>

        <hr className="separator" />

        {/* Main Content & Scrollbar */}
        <div className="main-content-area">
          <div className="terminal-feed">
            {events.map((event, index) => (
              <div key={index} className="event-text">{event}</div>
            ))}
          </div>
          
          {/* Mock Scrollbar to match the image */}
          <div className="scrollbar-container">
            <div className="scroll-arrow">▲</div>
            <div className="scroll-track">
              <div className="scroll-thumb"></div>
            </div>
            <div className="scroll-arrow">▼</div>
          </div>
        </div>

        <hr className="separator" />

        {/* Bottom Menu */}
        <div className="bottom-menu">
          <TvaLogo color="#ff8c42" width="20" height="20" />
          <div className="menu-items">
            <span>FILE</span>
            <span>EDIT</span>
            <span>VIEW</span>
            <span>MODE</span>
            <span>HELP</span>
          </div>
        </div>

      </div>
    </div>
  )
}

export default App;