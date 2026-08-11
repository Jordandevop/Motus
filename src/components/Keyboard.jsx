export function Keyboard({ onKeyPress, letterStates }) {
  const rows = [
    ['A', 'Z', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['Q', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'M'],
    ['W', 'X', 'C', 'V', 'B', 'N']
  ];

  const getKeyClass = (letter) => {
    if (!letterStates[letter]) return '';
    return letterStates[letter];
  };

  return (
    <div className="keyboard">
      {rows.map((row, idx) => (
        <div key={idx} className="keyboard-row">
          {idx === 2 && (
            <button
              className="key key-wide key-delete"
              onClick={() => onKeyPress('backspace')}
              title="Effacer (Backspace)"
              aria-label="Effacer"
            >
              ⌫ Effacer
            </button>
          )}
          {row.map((letter) => (
            <button
              key={letter}
              className={`key ${getKeyClass(letter)}`}
              onClick={() => onKeyPress(letter.toLowerCase())}
              title={letter}
              aria-label={letter}
            >
              {letter}
            </button>
          ))}
          {idx === 2 && (
            <button
              className="key key-wide key-validate"
              onClick={() => onKeyPress('enter')}
              title="Valider (Entrée)"
              aria-label="Valider"
            >
              ✓ Valider
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
