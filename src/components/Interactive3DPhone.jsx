import { useState, useRef, useEffect } from 'react';
import { 
  FaMicrochip, 
  FaBolt, 
  FaWaveSquare, 
  FaExpandArrowsAlt, 
  FaCube, 
  FaProjectDiagram, 
  FaCheckCircle,
  FaBatteryFull
} from 'react-icons/fa';
import { playMechanicalClick, playHoverTick } from './SoundEffects';

export default function Interactive3DPhone() {
  const [viewMode, setViewMode] = useState('exploded'); // 'assembled' | 'exploded' | 'xray'
  const [activeHotspot, setActiveHotspot] = useState('cpu');
  const [rotation, setRotation] = useState({ x: 14, y: -22 });
  const [isAutoRotate, setIsAutoRotate] = useState(false);
  const containerRef = useRef(null);

  // Auto-float gentle oscillation when not dragging
  useEffect(() => {
    let animationFrame;
    let time = 0;
    const animate = () => {
      if (isAutoRotate) {
        time += 0.015;
        setRotation({
          x: 12 + Math.sin(time * 0.8) * 6,
          y: Math.cos(time * 0.6) * 22,
        });
      }
      animationFrame = requestAnimationFrame(animate);
    };
    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [isAutoRotate]);

  const handleMouseMove = (e) => {
    if (isAutoRotate || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotX = -((y - centerY) / centerY) * 18 + 12;
    const rotY = ((x - centerX) / centerX) * 28 - 15;

    setRotation({ x: rotX, y: rotY });
  };

  const handleMouseLeave = () => {
    if (!isAutoRotate) {
      setRotation({ x: 14, y: -20 });
    }
  };

  const hotspots = [
    {
      id: 'cpu',
      name: 'Qualcomm / MediaTek SoC',
      type: 'Dual-Decker BGA IC',
      coords: { top: '34%', left: '50%' },
      skill: 'CPU & RAM Reballing, Stencil Heating, Underfill Cleaning & BGA Soldering',
      specs: '0.35mm Ball Pitch | Temperature profile: 320°C / 45s',
      tools: 'Mechanic Hot Air Gun + 0.12mm Black Stencil'
    },
    {
      id: 'pmic',
      name: 'Power Management (PMIC)',
      type: 'Buck & Boost Regulators',
      coords: { top: '48%', left: '38%' },
      skill: 'LDO Voltage Rail Tracing, Boot Sequence Verification, Short Circuit Injection',
      specs: 'VREG rails: 0.8V, 1.2V, 1.8V, 2.8V, 3.3V',
      tools: 'DC Power Supply (5A) + Thermal Camera'
    },
    {
      id: 'display',
      name: 'OLED / AMOLED Driver',
      type: '120Hz Display MIPI Rail',
      coords: { top: '22%', left: '60%' },
      skill: 'Flex Cable Micro-Jumpering, Touch IC Diagnostics & COF Flexbonding',
      specs: 'MIPI DSI 4-Lane Differential | VSN / VSP ±5.0V',
      tools: 'Digital Microscope + COF Bonding Machine'
    },
    {
      id: 'charging',
      name: 'Type-C Sub-Board & BMS',
      type: 'Fast Charge Controller',
      coords: { top: '78%', left: '50%' },
      skill: 'OVP IC Bypassing, CC1/CC2 PD Protocol Diagnostics, Battery Gas Gauge Tracing',
      specs: 'QC 4.0+ / PD 65W | VBUS 5V-20V Detection',
      tools: 'Type-C Power Delivery Analyzer + Multimeter'
    }
  ];

  const currentHotspotData = hotspots.find(h => h.id === activeHotspot);

  return (
    <div className="phone-3d-wrapper">
      {/* 3D Mode Selector Pills */}
      <div className="phone-mode-selector">
        <button
          type="button"
          className={`mode-btn ${viewMode === 'assembled' ? 'active' : ''}`}
          onClick={() => {
            playMechanicalClick();
            setViewMode('assembled');
          }}
        >
          <FaCube /> Assembled
        </button>

        <button
          type="button"
          className={`mode-btn ${viewMode === 'exploded' ? 'active' : ''}`}
          onClick={() => {
            playMechanicalClick();
            setViewMode('exploded');
          }}
        >
          <FaExpandArrowsAlt /> 3D Exploded
        </button>

        <button
          type="button"
          className={`mode-btn ${viewMode === 'xray' ? 'active' : ''}`}
          onClick={() => {
            playMechanicalClick();
            setViewMode('xray');
          }}
        >
          <FaProjectDiagram /> X-Ray Schematic
        </button>

        <button
          type="button"
          className={`mode-btn auto-btn ${isAutoRotate ? 'active' : ''}`}
          onClick={() => {
            playMechanicalClick();
            setIsAutoRotate(!isAutoRotate);
          }}
          title="Toggle gentle 3D rotation"
        >
          <FaWaveSquare /> {isAutoRotate ? 'Rotating' : 'Static'}
        </button>
      </div>

      {/* 3D Stage / Scene */}
      <div
        ref={containerRef}
        className="phone-3d-stage"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div
          className={`phone-3d-object mode-${viewMode}`}
          style={{
            transform: `perspective(1200px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
          }}
        >
          {/* Layer 1: Front 3D Glass & Frame */}
          <div className="phone-layer layer-front-glass">
            <div className="glass-reflection"></div>
            <div className="speaker-earpiece"></div>
            <div className="front-camera-lens"></div>
            <div className="layer-tag">Front Curved Glass (+90px)</div>
          </div>

          {/* Layer 2: OLED Display / Active Screen */}
          <div className="phone-layer layer-screen">
            <div className="screen-content">
              <div className="screen-header">
                <span className="live-status"><span className="pulse-dot"></span> DIAGNOSTIC LIVE</span>
                <span className="battery-level"><FaBatteryFull /> 98%</span>
              </div>
              
              <div className="hud-center">
                <div className="hud-icon-ring">
                  <FaMicrochip className="hud-chip-icon" />
                </div>
                <h4>MOBILETRACK OS v4.2</h4>
                <div className="diagnostic-meter">
                  <div className="meter-label">
                    <span>Motherboard Health</span>
                    <span>100% OK</span>
                  </div>
                  <div className="meter-bar"><div className="meter-fill"></div></div>
                </div>
              </div>

              <div className="live-telemetry-grid">
                <div className="telemetry-pill">
                  <small>VBUS RAIL</small>
                  <strong>5.04 V</strong>
                </div>
                <div className="telemetry-pill">
                  <small>PMIC BOOT</small>
                  <strong>NOMINAL</strong>
                </div>
                <div className="telemetry-pill">
                  <small>CURRENT</small>
                  <strong>1.45 A</strong>
                </div>
                <div className="telemetry-pill">
                  <small>THERMAL</small>
                  <strong>31.8 °C</strong>
                </div>
              </div>
            </div>
            <div className="layer-tag">120Hz AMOLED Panel (+45px)</div>
          </div>

          {/* Layer 3: Dual-Layer Motherboard (Logic Board) */}
          <div className="phone-layer layer-motherboard">
            <div className="pcb-copper-traces">
              <div className="trace-line trace-1"></div>
              <div className="trace-line trace-2"></div>
              <div className="trace-line trace-3"></div>
              <div className="test-point tp-1"></div>
              <div className="test-point tp-2"></div>
              <div className="test-point tp-3"></div>
              <div className="test-point tp-4"></div>
            </div>

            {/* Microchips with 3D bevel */}
            <div className="bga-chip chip-soc">
              <div className="chip-label">
                <span>QUALCOMM</span>
                <strong>SNAPDRAGON</strong>
              </div>
            </div>

            <div className="bga-chip chip-pmic">
              <span>PM8350</span>
            </div>

            <div className="bga-chip chip-emmc">
              <span>UFS 3.1</span>
            </div>

            <div className="bga-chip chip-rf">
              <span>5G RF</span>
            </div>

            {/* Clickable Hotspots */}
            {hotspots.map((spot) => (
              <button
                key={spot.id}
                type="button"
                className={`hotspot-node ${activeHotspot === spot.id ? 'active' : ''}`}
                style={{ top: spot.coords.top, left: spot.coords.left }}
                onClick={(e) => {
                  e.stopPropagation();
                  playMechanicalClick();
                  setActiveHotspot(spot.id);
                }}
                onMouseEnter={() => playHoverTick()}
                aria-label={`Inspect ${spot.name}`}
              >
                <span className="hotspot-pulse"></span>
                <span className="hotspot-core"><FaBolt /></span>
                <span className="hotspot-tooltip">{spot.name}</span>
              </button>
            ))}

            <div className="layer-tag">Dual-Layer PCB & Chips (0px)</div>
          </div>

          {/* Layer 4: Battery & Graphite Thermal Sheet */}
          <div className="phone-layer layer-battery">
            <div className="battery-skin">
              <div className="battery-brand">
                <FaBolt /> 5000mAh LI-ION SMART CELL
              </div>
              <div className="battery-warning">
                INTEGRATED BMS CHARGING PROTECTION
              </div>
              <div className="battery-contacts">
                <span>+</span>
                <span>ID</span>
                <span>NTC</span>
                <span>-</span>
              </div>
            </div>
            <div className="layer-tag">5000mAh Battery & Thermal (-40px)</div>
          </div>

          {/* Layer 5: Glass/Ceramic Back Shell with Camera Island */}
          <div className="phone-layer layer-back-shell">
            <div className="camera-island-3d">
              <div className="lens lens-main"></div>
              <div className="lens lens-ultra"></div>
              <div className="flash-led"></div>
              <span className="camera-text">108MP OIS</span>
            </div>
            <div className="wireless-coil"></div>
            <div className="mobiletrack-watermark">
              MOBILE<span>TRACK</span>
            </div>
            <div className="layer-tag">Curved Ceramic Rear Shell (-80px)</div>
          </div>
        </div>
      </div>

      {/* Interactive Component Diagnostics HUD / Skill Card */}
      {currentHotspotData && (
        <div className="component-hud-card">
          <div className="hud-header">
            <div className="hud-title-badge">
              <FaMicrochip className="hud-badge-icon" />
              <div>
                <h5>{currentHotspotData.name}</h5>
                <span className="hud-component-type">{currentHotspotData.type}</span>
              </div>
            </div>
            <span className="hud-status-badge">
              <FaCheckCircle /> Practical Lab Focus
            </span>
          </div>

          <div className="hud-body">
            <div className="hud-section">
              <label>PRACTICAL TRAINING SKILL:</label>
              <p>{currentHotspotData.skill}</p>
            </div>

            <div className="hud-meta-grid">
              <div className="hud-meta-item">
                <small>Hardware Specs</small>
                <span>{currentHotspotData.specs}</span>
              </div>
              <div className="hud-meta-item">
                <small>Lab Equipment Used</small>
                <span>{currentHotspotData.tools}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
