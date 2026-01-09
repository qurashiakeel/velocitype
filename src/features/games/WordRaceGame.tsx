import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Zap, RefreshCcw, X, Timer, Trophy } from 'lucide-react';
import { TEST_CONTENT } from '@/lib/test-data';
import { useProgress } from '@/hooks/useProgress';
import { useSoundEffects } from '@/hooks/useSoundEffects';

// Combine word lists and filter for length to ensure they are playable
const WORD_LIST = [
  ...TEST_CONTENT[0].text.split(' '),
  ...TEST_CONTENT[2].text.split(' '),
].filter((w) => w.length > 3);

export const WordRaceGame = ({ onExit }: { onExit: () => void }) => {
  const { progress } = useProgress();
  const { playSound } = useSoundEffects(); // Initialize

  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [currentWord, setCurrentWord] = useState('');
  const [input, setInput] = useState('');
  const [timeLeft, setTimeLeft] = useState(100); // Percentage
  const [gameOver, setGameOver] = useState(false);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const difficultyRef = useRef(0.5); // Decay rate (increases as you score higher)

  const startGame = () => {
    setIsPlaying(true);
    setGameOver(false);
    setScore(0);
    setInput('');
    setTimeLeft(100);
    difficultyRef.current = 0.5;
    nextWord();

    // Start Timer
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        const newVal = prev - difficultyRef.current;
        if (newVal <= 0) {
          // If time hits 0, trigger end game
          // We use a flag inside the effect to actually handle the state update safely
          return 0;
        }
        return newVal;
      });
    }, 50); // Tick every 50ms
  };

  // Watch for timeLeft reaching 0 to trigger Game Over
  useEffect(() => {
    if (isPlaying && timeLeft <= 0) {
      endGame();
    }
  }, [timeLeft, isPlaying]);

  const endGame = () => {
    setGameOver(true);
    setIsPlaying(false);
    if (timerRef.current) clearInterval(timerRef.current);
    playSound('gameover'); // Game Over sound
  };

  const nextWord = () => {
    const word = WORD_LIST[
      Math.floor(Math.random() * WORD_LIST.length)
    ].replace(/[.,]/g, '');
    setCurrentWord(word);
    setInput('');
    setTimeLeft(100); // Reset time for new word
  };

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setInput(val);

    if (val === currentWord) {
      setScore((s) => s + 1);
      difficultyRef.current += 0.1;
      playSound('pop'); // Success sound
      nextWord();
    } else if (!currentWord.startsWith(val)) {
      // Optional: Play click or error if they type a totally wrong letter
      playSound('error');
    } else {
      playSound('click'); // Play click on typing
    }
  };

  // Cleanup
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  return (
    <div className="h-[calc(100vh-100px)] flex flex-col items-center justify-center relative bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800">
      {/* Header */}
      <div className="absolute top-0 left-0 w-full p-4 flex justify-between items-center">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 text-xl font-bold dark:text-white">
            <Zap className="text-orange-500 fill-current" />
            Score: {score}
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-500 font-medium">
            <Trophy className="h-4 w-4 text-amber-500" /> Best:{' '}
            {progress.games?.timeAttackHighScore || 0}
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={onExit}
          className="dark:text-white"
        >
          <X className="h-6 w-6" />
        </Button>
      </div>

      {/* Game Content */}
      <div className="w-full max-w-md text-center space-y-8">
        {!isPlaying && !gameOver && (
          <div className="text-center animate-in zoom-in-50">
            <Zap className="h-24 w-24 text-orange-500 mx-auto mb-6" />
            <h2 className="text-3xl font-bold dark:text-white mb-2">
              Time Attack
            </h2>
            <p className="text-slate-500 mb-8">
              Type the word before the timer runs out!
            </p>
            <Button
              size="lg"
              onClick={startGame}
              className="text-xl px-12 py-6 bg-orange-600 hover:bg-orange-700 text-white"
            >
              Start Game
            </Button>
          </div>
        )}

        {isPlaying && (
          <div className="space-y-6">
            {/* Timer Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-400 uppercase">
                <span>Time Left</span>
                <span>Danger</span>
              </div>
              <Progress
                value={timeLeft}
                className={`h-4 ${
                  timeLeft < 30 ? 'bg-red-100' : 'bg-slate-100'
                }`}
              />
            </div>

            {/* The Word */}
            <div className="text-6xl font-black text-slate-800 dark:text-white tracking-wider my-8">
              {currentWord.split('').map((char, i) => {
                let color = 'text-slate-800 dark:text-white';
                if (i < input.length) {
                  color =
                    input[i] === char ? 'text-emerald-500' : 'text-red-500';
                }
                return (
                  <span key={i} className={color}>
                    {char}
                  </span>
                );
              })}
            </div>

            {/* Input */}
            <input
              autoFocus
              type="text"
              value={input}
              onChange={handleInput}
              className="w-full text-center text-3xl font-mono p-4 rounded-xl border-2 border-orange-500 focus:outline-none focus:ring-4 focus:ring-orange-500/20 bg-white dark:bg-slate-900 dark:text-white"
            />
          </div>
        )}

        {gameOver && (
          <div className="text-center animate-in zoom-in-50">
            <Timer className="h-24 w-24 text-slate-300 mx-auto mb-6" />
            <h2 className="text-4xl font-black dark:text-white mb-2">
              TIME'S UP
            </h2>
            <p className="text-2xl mb-2 dark:text-slate-400">
              You scored:{' '}
              <span className="text-orange-500 font-bold">{score}</span>
            </p>
            <p className="text-sm text-slate-300 mb-8">
              High Score:{' '}
              {Math.max(score, progress.games?.timeAttackHighScore || 0)}
            </p>
            <div className="flex justify-center gap-4">
              <Button variant="secondary" onClick={onExit}>
                Exit
              </Button>
              <Button
                className="bg-orange-600 hover:bg-orange-700 text-white"
                onClick={startGame}
              >
                <RefreshCcw className="mr-2 h-4 w-4" /> Try Again
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
