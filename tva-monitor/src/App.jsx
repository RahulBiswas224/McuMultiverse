import { useState, useEffect, useRef } from 'react';
import './App.css';

const TvaLogo = ({ color = "#ff4d4d", width = "24", height = "24" }) => (
  <svg width={width} height={height} viewBox="0 0 24 24" fill="none">
    <path d="M4 22V6H8V2H16V6H20V22H16V10H8V22H4Z" fill={color}/>
  </svg>
);

function App() {
  const [events, setEvents] = useState([]);
  const [status, setStatus] = useState("ANALYZING TIMELINE...");
  const [statusClass, setStatusClass] = useState("status-secure");
  
  // Refs for tracking scroll and auto-scrolling
  const feedRef = useRef(null);
  const feedEndRef = useRef(null);
  
  // State to control the functional scrollbar thumb position (%)
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let isMounted = true;
    const timeouts = [];
    setEvents([]); 

    const fetchTimeline = async () => {
      try {
        const response = await fetch('http://localhost:3001/api/events');
        const dbRows = await response.json();
        const universeData = dbRows.map(row => `${row.year}: ${row.event_description}`);
        
        let delay = 0;
        universeData.forEach((event, index) => {
          const timeoutId = setTimeout(() => {
            if (isMounted) {
              setEvents(prev => [...prev, event]);
              if (index === universeData.length - 1) {
                setStatus("BRANCH VARIANCE DETECTED");
                setStatusClass("status-variance");
              }
            }
          }, delay);
          
          timeouts.push(timeoutId);
          delay += 1000;
        });
      } catch (error) {
        if (isMounted) {
          setEvents(["ERROR: UNABLE TO ESTABLISH CONNECTION..."]);
          setStatus("CONNECTION FAILED");
          setStatusClass("status-variance");
        }
      }
    };

    fetchTimeline();

    return () => {
      isMounted = false;
      timeouts.forEach(clearTimeout);
    };
  }, []);

  // Auto-scroll to bottom when new events load
  useEffect(() => {
    feedEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [events]);

  // Handle calculating scroll percentage for the custom thumb
  const handleScroll = () => {
    if (feedRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = feedRef.current;
      const totalScrollable = scrollHeight - clientHeight;
      
      if (totalScrollable > 0) {
        const progress = (scrollTop / totalScrollable) * 100;
        setScrollProgress(progress);
      } else {
        setScrollProgress(0);
      }
    }
  };

  // Allow clicking the arrows to scroll up or down line by line
  const scrollByAmount = (amount) => {
    if (feedRef.current) {
      feedRef.current.scrollBy({ top: amount, behavior: 'smooth' });
    }
  };

  return (
    <div className="prop-monitor-bezel">
      <div className="top-branding">
        <TvaLogo color="#f0f0f0" width="28" height="28" />
        <span className="agency-name">TIME VARIANCE AUTHORITY</span>
      </div>

      <div className="crt-screen">
        <div className="crt-overlay crt-scanlines"></div>
        <div className="crt-overlay crt-vignette"></div>

        <div className="screen-header">
          <h2>TVA Temporal Monitor</h2>
          <h3 className={`monitor-status ${statusClass}`}>{status}</h3>
        </div>

        <hr className="separator" />

        <div className="main-content-area">
          {/* Real scroll container */}
          <div className="terminal-feed" ref={feedRef} onScroll={handleScroll}>
            {events.map((event, index) => (
              <div key={index} className="event-text">{event}</div>
            ))}
            <div ref={feedEndRef} />
          </div>
          
          {/* Functional Custom Scrollbar */}
          <div className="scrollbar-container">
            <div className="scroll-arrow" onClick={() => scrollByAmount(-50)}>▲</div>
            <div className="scroll-track">
              {/* Dynamic inline style uses scrollProgress to move the thumb */}
              <div 
                className="scroll-thumb" 
                style={{ top: `${scrollProgress * 0.75}%` }}
              ></div>
            </div>
            <div className="scroll-arrow" onClick={() => scrollByAmount(50)}>▼</div>
          </div>
        </div>

        <hr className="separator" />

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