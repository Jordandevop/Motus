export function Modal({ isActive, title, message, word, onClose, buttonText = 'Nouvelle partie' }) {
  return (
    <div className={`modal-overlay ${isActive ? 'active' : ''}`}>
      <div className="modal-content">
        <h2>{title}</h2>
        <p>{message}</p>
        {word && (
          <p style={{ fontSize: '1.3rem', color: 'var(--yellow)', marginBottom: '20px' }}>
            {word}
          </p>
        )}
        <button className="close-btn" onClick={onClose}>
          {buttonText}
        </button>
      </div>
    </div>
  );
}
