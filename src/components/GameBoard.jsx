import { normalizeLetter } from '../utils/normalize';

export function GameBoard({ word, guesses, currentGuess, wellPlacedLetters = {} }) {
  const displayWord = word.slice(0, 1) + '-'.repeat(word.length - 1);
  const normalizedWord = normalizeLetter(word);

  const getLetterClass = (letter, index, guessIndex) => {
    if (!letter || letter === '-') return '';
    const upper = normalizeLetter(letter);
    if (normalizedWord[index] === upper) return 'correct';
    if (normalizedWord.includes(upper)) return 'present';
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
            {Array.from({ length: word.length }).map((_, idx) => {
              let letter = '-';
              let className = '';

              if (idx === 0) {
                letter = word[0];
              } else if (currentGuess[idx - 1]) {
                letter = currentGuess[idx - 1];
              } else if (wellPlacedLetters[idx]) {
                letter = wellPlacedLetters[idx];
                className = 'correct locked';
              }

              return (
                <div key={idx} className={`letter-box ${className}`}>
                  {letter}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
