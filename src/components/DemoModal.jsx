import { FaTimes, FaCheckCircle, FaWrench, FaGraduationCap } from 'react-icons/fa';
import { playMechanicalClick } from './SoundEffects';

export default function DemoModal({ demo, onClose, onEnquire }) {
  if (!demo) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div 
        className="modal-3d-container" 
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          className="modal-close-btn"
          onClick={() => {
            playMechanicalClick();
            onClose();
          }}
          aria-label="Close modal"
        >
          <FaTimes />
        </button>

        <div className="modal-header">
          <div className="modal-tag">PRACTICAL DEMONSTRATION WORKSHOP</div>
          <h2>{demo.title}</h2>
          <p>{demo.summary}</p>
        </div>

        <div className="modal-content-grid">
          <div className="modal-column">
            <h4><FaWrench /> Lab Machinery & Tools Used</h4>
            <ul className="modal-tool-list">
              {demo.tools.map((tool, idx) => (
                <li key={idx}>
                  <FaCheckCircle className="check-icon" />
                  <span>{tool}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="modal-column">
            <h4><FaGraduationCap /> Hands-On Skills Mastered</h4>
            <ul className="modal-skill-list">
              {demo.skills.map((skill, idx) => (
                <li key={idx}>
                  <span className="step-num">0{idx + 1}</span>
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="modal-footer">
          <div className="modal-meta-info">
            <span><strong>Duration:</strong> {demo.duration}</span>
            <span><strong>Difficulty:</strong> {demo.difficulty}</span>
          </div>

          <button
            type="button"
            className="btn-3d btn-primary"
            onClick={() => {
              playMechanicalClick();
              onEnquire(demo.title);
              onClose();
            }}
          >
            Enquire for This Demo Class →
          </button>
        </div>
      </div>
    </div>
  );
}
