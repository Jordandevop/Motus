export function GameBoard({ word, guesses, currentGuess }) {
  const displayWord = word.slice(0, 1) + '-'.repeat(word.length - 1);

  const getLetterClass = (letter, index, guessIndex) => {
    if (!letter || letter === '-') return '';
    if (word[index] === letter) return 'correct';
    if (word.includes(letter)) return 'present';
    return 'absent';
  };

  return (
    <div className="game-container">
      <div className="word-display">{displayWord}</div>

      {guesses.map((guess, guessIndex) => (
        <div key={guessIndex} className="row-container">
          <div className="row-label">Tentative {guessIndex + 1}</div>
          <div className="attempts-grid">
            {guess.split('').map((letter, idx) => (
              <div
                key={idx}
                className={`letter-box ${getLetterClass(letter, idx, guessIndex)}`}
              >
                {letter}
              </div>
            ))}
          </div>
        </div>
      ))}

      {guesses.length < 6 && (
        <div className="row-container">
          <div className="row-label">Tentative {guesses.length + 1}</div>
          <div className="attempts-grid">
            {Array.from({ length: word.length }).map((_, idx) => (
              <div key={idx} className="letter-box">
                {idx === 0 ? word[0] : currentGuess[idx] || '-'}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
