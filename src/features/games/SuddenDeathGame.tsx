import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Skull, RefreshCcw, X, Trophy } from 'lucide-react';
import { TEST_CONTENT } from '@/lib/test-data';
import { useProgress } from '@/hooks/useProgress';

const WORD_LIST = TEST_CONTENT[2].text.split(' ').filter((w) => w.length > 2);

export const SuddenDeathGame = ({ onExit }: { onExit: () => void }) => {
  const { progress, saveGameScore } = useProgress();
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [currentWord, setCurrentWord] = useState('');
  const [input, setInput] = useState('');
  const [gameOver, setGameOver] = useState(false);
  const [timeLeft, setTimeLeft] = useState(3000); // 3 seconds per word

  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    if (isPlaying && !gameOver) {
      timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 10) {
            endGame();
            return 0;
          }
          return prev - 10;
        });
      }, 10);
    }
    return () => clearInterval(timer);
  }, [isPlaying, gameOver]);

  const startGame = () => {
    setIsPlaying(true);
    setGameOver(false);
    setScore(0);
    setInput('');
    nextWord();
  };

  const nextWord = () => {
    setCurrentWord(
      WORD_LIST[Math.floor(Math.random() * WORD_LIST.length)].replace(
        /[.,]/g,
        ''
      )
    );
    setInput('');
    // Time decreases as you score higher, min 1 second
    const newTime = Math.max(1000, 3000 - score * 50);
    setTimeLeft(newTime);
  };

  const endGame = () => {
    setGameOver(true);
    setIsPlaying(false);
    saveGameScore('suddenDeathHighScore', score);
  };

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;

    // SUDDEN DEATH LOGIC: If input doesn't match start of word, instant death
    if (!currentWord.startsWith(val)) {
      endGame();
      return;
    }

    setInput(val);

    if (val === currentWord) {
      setScore((s) => s + 1);
      nextWord();
    }
  };

  return (
    <div className="h-[calc(100vh-100px)] flex flex-col items-center justify-center relative bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800">
      <div className="absolute top-0 left-0 w-full p-4 flex justify-between items-center">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 text-xl font-bold dark:text-white">
            <Skull className="text-purple-600 fill-current" />
            Score: {score}
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-500 font-medium">
            <Trophy className="h-4 w-4 text-amber-500" /> Best:{' '}
            {progress.games?.suddenDeathHighScore || 0}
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

      <div className="w-full max-w-md text-center">
        {!isPlaying && !gameOver && (
          <div className="animate-in zoom-in-50">
            <Skull className="h-24 w-24 text-purple-600 mx-auto mb-6" />
            <h2 className="text-3xl font-bold dark:text-white mb-2">
              Sudden Death
            </h2>
            <p className="text-slate-500 mb-8">
              One wrong letter or time out = Game Over.
            </p>
            <Button
              size="lg"
              onClick={startGame}
              className="text-xl px-12 py-6 bg-purple-700 hover:bg-purple-800 text-white"
            >
              Start Challenge
            </Button>
          </div>
        )}

        {isPlaying && (
          <div className="space-y-8">
            <div className="text-6xl font-black text-slate-800 dark:text-white">
              {currentWord}
            </div>
            <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-purple-600 transition-all duration-75"
                style={{ width: `${(timeLeft / 3000) * 100}%` }}
              />
            </div>
            <input
              autoFocus
              type="text"
              value={input}
              onChange={handleInput}
              className="w-full text-center text-3xl font-mono p-4 rounded-xl border-4 border-purple-600 focus:outline-none bg-white dark:bg-slate-900 dark:text-white"
            />
            <p className="text-red-500 font-bold animate-pulse">
              NO MISTAKES ALLOWED
            </p>
          </div>
        )}

        {gameOver && (
          <div className="animate-in zoom-in-50">
            <h2 className="text-4xl font-black text-red-600 mb-2">YOU DIED</h2>
            <p className="text-2xl mb-8 dark:text-slate-400">
              Streak: <span className="font-bold text-white">{score}</span>
            </p>
            <div className="flex justify-center gap-4">
              <Button variant="secondary" onClick={onExit}>
                Exit
              </Button>
              <Button
                className="bg-purple-700 hover:bg-purple-800 text-white"
                onClick={startGame}
              >
                <RefreshCcw className="mr-2 h-4 w-4" /> Retry
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
