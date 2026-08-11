import { useState, useEffect, useRef } from 'react';
import { Header } from './components/Header';
import { Stats } from './components/Stats';
import { GameBoard } from './components/GameBoard';
import { Keyboard } from './components/Keyboard';
import { Modal } from './components/Modal';
import { getWordByLength, getWordByLengthSync } from './data/words';
import { normalizeLetter } from './utils/normalize';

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
  const [showWelcome, setShowWelcome] = useState(true);
  const [wellPlacedLetters, setWellPlacedLetters] = useState({});
  const [isValidating, setIsValidating] = useState(false);
  const [selectedLetterCount, setSelectedLetterCount] = useState(null);
  const [gameStarted, setGameStarted] = useState(false);
  const [showLetterSelection, setShowLetterSelection] = useState(false);

  const isValidatingRef = useRef(false);
  const guessesRef = useRef([]);
  const gameIdRef = useRef(0);

  const initializeGame = async () => {
    const length = selectedLetterCount || 5;
    const gameId = ++gameIdRef.current;

    isValidatingRef.current = false;
    guessesRef.current = [];

    setWord(getWordByLengthSync(length));
    setGuesses([]);
    setCurrentGuess('');
    setGameOver(false);
    setGameWon(false);
    setLetterStates({});
    setWellPlacedLetters({});
    setMessage('');
    setGameStarted(true);

    try {
      const apiWord = await getWordByLength(length);
      if (apiWord && gameIdRef.current === gameId && guessesRef.current.length === 0) {
        setWord(apiWord);
      }
    } catch (error) {
      console.debug('Fallback to local word');
    }
  };

  const updateLetterStates = (guess, word) => {
    const newStates = { ...letterStates };
    const normalizedWord = normalizeLetter(word);

    guess.split('').forEach((letter, idx) => {
      if (letter === '-') return;

      const key = normalizeLetter(letter);
      if (normalizedWord[idx] === key) {
        newStates[key] = 'correct';
      } else if (normalizedWord.includes(key) && newStates[key] !== 'correct') {
        newStates[key] = 'present';
      } else {
        newStates[key] = 'absent';
      }
    });

    setLetterStates(newStates);
  };

  const validateGuess = () => {
    if (isValidatingRef.current || gameOver || guessesRef.current.length >= 6) return;

    if (currentGuess.length !== word.length - 1) {
      setMessage('❌ Complétez le mot!');
      setTimeout(() => setMessage(''), 1500);

      if (navigator.vibrate) {
        navigator.vibrate(100);
      }
      return;
    }

    isValidatingRef.current = true;
    setIsValidating(true);

    const newGuess = (word[0] + currentGuess).toUpperCase();
    const newGuesses = [...guessesRef.current, newGuess];
    guessesRef.current = newGuesses;
    setGuesses(newGuesses);
    updateLetterStates(newGuess, word);

    const normalizedWord = normalizeLetter(word);
    const normalizedGuess = normalizeLetter(newGuess);
    const newWellPlaced = { ...wellPlacedLetters };
    newGuess.split('').forEach((letter, idx) => {
      if (normalizedWord[idx] === normalizedGuess[idx]) {
        newWellPlaced[idx] = letter;
      }
    });
    setWellPlacedLetters(newWellPlaced);

    if (navigator.vibrate && Object.keys(newWellPlaced).length > Object.keys(wellPlacedLetters).length) {
      navigator.vibrate([100, 50, 100]);
    }

    if (normalizedGuess === normalizedWord) {
      setGameWon(true);
      setGameOver(true);
      const newWins = wins + 1;
      const newTotal = totalAttempts + (newGuesses.length);
      setWins(newWins);
      setTotalAttempts(newTotal);
      localStorage.setItem('wins', newWins);
      localStorage.setItem('totalAttempts', newTotal);

      if (navigator.vibrate) {
        navigator.vibrate([200, 100, 200, 100, 200]);
      }
      return;
    }

    if (newGuesses.length >= 6) {
      setGameOver(true);
      const newLosses = losses + 1;
      setLosses(newLosses);
      localStorage.setItem('losses', newLosses);

      if (navigator.vibrate) {
        navigator.vibrate(500);
      }
      return;
    }

    setCurrentGuess('');
    setTimeout(() => {
      isValidatingRef.current = false;
      setIsValidating(false);
    }, 500);
  };

  const handleKeyPress = (key) => {
    if (gameOver) return;

    if (key === 'enter') {
      validateGuess();
      return;
    }

    if (key === 'backspace') {
      if (currentGuess.length > 0) {
        setCurrentGuess(prev => prev.slice(0, -1));
      }
      return;
    }

    if (key.match(/^[a-z]$/i)) {
      if (currentGuess.length < word.length - 1) {
        setCurrentGuess(prev => (prev + key).slice(0, word.length - 1));
      }
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!word) return;
      handleKeyPress(e.key.toLowerCase());
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentGuess, gameOver, word, wellPlacedLetters]);

  const average = totalAttempts > 0 ? totalAttempts / (wins + losses) : 0;

  return (
    <div>
      <Header />
      <Stats wins={wins} losses={losses} average={average} />


      {word && gameStarted && (
        <>
          <GameBoard word={word} guesses={guesses} currentGuess={currentGuess} wellPlacedLetters={wellPlacedLetters} />
          <Keyboard onKeyPress={handleKeyPress} letterStates={letterStates} />

          <div className="button-group">
            <button className="btn btn-primary" onClick={() => {
              setGameStarted(false);
              setSelectedLetterCount(null);
              setWord('');
              setShowWelcome(true);
              setShowLetterSelection(false);
            }}>
              Nouvelle partie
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

      {showWelcome && !showLetterSelection && (
        <Modal
          isActive={true}
          title="🎮 Bienvenue dans MOTUS"
          message="Trouvez le mot caché en 6 tentatives ! La première lettre est toujours révélée."
          showRules={true}
          onClose={() => {
            setShowWelcome(false);
            setShowLetterSelection(true);
          }}
          buttonText="Commencer"
        />
      )}

      {showLetterSelection && !word && (
        <Modal
          isActive={true}
          title="📊 Choisir le nombre de lettres"
          message="Sélectionne la difficulté"
          onClose={() => {
            if (selectedLetterCount) {
              initializeGame();
              setGameStarted(true);
            }
          }}
          buttonText={selectedLetterCount ? "Commencer" : "Sélectionne d'abord"}
          custom={
            <div className="letter-selection">
              {[5, 6, 7, 8].map((num) => (
                <button
                  key={num}
                  className={`letter-btn ${selectedLetterCount === num ? 'selected' : ''}`}
                  onClick={() => setSelectedLetterCount(num)}
                >
                  {num} lettres
                </button>
              ))}
            </div>
          }
        />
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
        <div className="message-notification">
          {message}
        </div>
      )}
    </div>
  );
}
