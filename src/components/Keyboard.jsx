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
              className="key key-wide absent"
              onClick={() => onKeyPress('backspace')}
            >
              ⌫ Effacer
            </button>
          )}
          {row.map((letter) => (
            <button
              key={letter}
              className={`key ${getKeyClass(letter)}`}
              onClick={() => onKeyPress(letter.toLowerCase())}
            >
              {letter}
            </button>
          ))}
          {idx === 2 && (
            <button
              className="key key-wide"
              onClick={() => onKeyPress('enter')}
            >
              ↵ Valider
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
