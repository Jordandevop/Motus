export function Modal({ isActive, title, message, word, onClose, buttonText = 'Nouvelle partie', showRules = false, custom = null }) {
  return (
    <div className={`modal-overlay ${isActive ? 'active' : ''}`}>
      <div className="modal-content">
        <h2>{title}</h2>
        <p>{message}</p>

        {custom && (
          <div>
            {custom}
          </div>
        )}

        {showRules && (
          <div className="modal-rules">
            <div className="rule-item">
              <span className="rule-dot" style={{ background: 'var(--red)' }}>●</span>
              <span>Lettre bien placée</span>
            </div>
            <div className="rule-item">
              <span className="rule-dot" style={{ background: 'var(--yellow)' }}>●</span>
              <span>Lettre mal placée</span>
            </div>
            <div className="rule-item">
              <span className="rule-dot" style={{ background: '#999' }}>●</span>
              <span>Lettre absente</span>
            </div>
          </div>
        )}

        {word && (
          <p className="modal-word">
            {word}
          </p>
        )}
        <button className="close-btn" onClick={onClose} disabled={!custom && buttonText === "Sélectionne d'abord"}>
          {buttonText}
        </button>
      </div>
    </div>
  );
}
