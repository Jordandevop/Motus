import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Stats } from './components/Stats';
import { GameBoard } from './components/GameBoard';
import { Keyboard } from './components/Keyboard';
import { Modal } from './components/Modal';
import { getRandomWord } from './data/words';

export default function App() {
  const [word, setWord] = useState('');
  const [guesses, setGuesses] = useState([]);
  const [currentGuess, setCurrentGuess] = useState('');
  const [wins, setWins] = useState(() => parseInt(localStorage.getItem('wins')) || 0);
  const [losses, setLosses] = useState(() => parseInt(localStorage.getItem('losses')) || 0);
  const [totalAttempts, setTotalAttempts] = useState(() => parseInt(localStorage.getItem('totalAttempts')) || 0);
  const [gameOver, setGameOver] = useState(false);
  const [gameWon, setGameWon] = useState(false);
  const [letterStates, setLetterStates] = useState({});
  const [message, setMessage] = useState('');

  // Initialize game
  useEffect(() => {
    initializeGame();
  }, []);

  const initializeGame = () => {
    const newWord = getRandomWord().toUpperCase();
    setWord(newWord);
    setGuesses([]);
    setCurrentGuess('');
    setGameOver(false);
    setGameWon(false);
    setLetterStates({});
    setMessage('');
  };

  const updateLetterStates = (guess, word) => {
    const newStates = { ...letterStates };

    guess.split('').forEach((letter, idx) => {
      if (letter === '-') return;

      const upper = letter.toUpperCase();
      if (word[idx] === upper) {
        newStates[upper] = 'correct';
      } else if (word.includes(upper) && newStates[upper] !== 'correct') {
        newStates[upper] = 'present';
      } else {
        newStates[upper] = 'absent';
      }
    });

    setLetterStates(newStates);
  };

  const validateGuess = () => {
    if (currentGuess.length !== word.length) {
      setMessage('Le mot doit contenir ' + word.length + ' lettres');
      setTimeout(() => setMessage(''), 2000);
      return;
    }

    const newGuess = word[0] + currentGuess.slice(1);
    const newGuesses = [...guesses, newGuess];
    setGuesses(newGuesses);
    updateLetterStates(newGuess, word);

    // Check if won
    if (newGuess === word) {
      setGameWon(true);
      setGameOver(true);
      const newWins = wins + 1;
      const newTotal = totalAttempts + (newGuesses.length);
      setWins(newWins);
      setTotalAttempts(newTotal);
      localStorage.setItem('wins', newWins);
      localStorage.setItem('totalAttempts', newTotal);
      return;
    }

    // Check if lost
    if (newGuesses.length === 6) {
      setGameOver(true);
      const newLosses = losses + 1;
      setLosses(newLosses);
      localStorage.setItem('losses', newLosses);
      return;
    }

    setCurrentGuess('');
  };

  const handleKeyPress = (key) => {
    if (gameOver) return;

    if (key === 'enter') {
      validateGuess();
      return;
    }

    if (key === 'backspace') {
      setCurrentGuess(prev => prev.slice(0, -1));
      return;
    }

    if (key.match(/^[a-z]$/i)) {
      if (currentGuess.length < word.length - 1) {
        setCurrentGuess(prev => (prev + key).slice(0, word.length - 1));
      }
    }
  };

  // Physical keyboard support
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!word) return;
      handleKeyPress(e.key.toLowerCase());
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentGuess, gameOver, word]);

  const average = totalAttempts > 0 ? totalAttempts / (wins + losses) : 0;

  return (
    <div>
      <Header />
      <Stats wins={wins} losses={losses} average={average} />

      {word && (
        <>
          <GameBoard word={word} guesses={guesses} currentGuess={currentGuess} />
          <Keyboard onKeyPress={handleKeyPress} letterStates={letterStates} />

          <div className="button-group">
            <button className="btn btn-primary" onClick={initializeGame}>
              Nouveau jeu
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => {
                setWins(0);
                setLosses(0);
                setTotalAttempts(0);
                localStorage.clear();
              }}
            >
              Réinitialiser scores
            </button>
          </div>
        </>
      )}

      <Modal
        isActive={gameWon}
        title="🎉 Victoire !"
        message={`Vous avez trouvé le mot en ${guesses.length} tentative${guesses.length > 1 ? 's' : ''} !`}
        onClose={initializeGame}
        buttonText="Nouvelle partie"
      />

      <Modal
        isActive={gameOver && !gameWon}
        title="😢 Défaite"
        message="Vous n'avez pas trouvé le mot..."
        word={word}
        onClose={initializeGame}
        buttonText="Réessayer"
      />

      {message && (
        <div style={{
          position: 'fixed',
          top: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'rgba(0,0,0,0.8)',
          color: 'white',
          padding: '15px 30px',
          borderRadius: '10px',
          zIndex: 2000
        }}>
          {message}
        </div>
      )}
    </div>
  );
}
