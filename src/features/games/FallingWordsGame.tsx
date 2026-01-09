import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Heart, RefreshCcw, X, Trophy } from 'lucide-react';
import { TEST_CONTENT } from '@/lib/test-data';
import { useProgress } from '@/hooks/useProgress';
import { useSoundEffects } from '@/hooks/useSoundEffects';

// Prepare word list
const WORD_LIST = TEST_CONTENT[0].text.replace(/[.,]/g, '').split(' ');

interface FallingWord {
  id: number;
  text: string;
  x: number; // Percentage 0-90
  y: number; // Percentage 0-100
}

export const FallingWordsGame = ({ onExit }: { onExit: () => void }) => {
  const { progress, saveGameScore } = useProgress();
  const { playSound } = useSoundEffects(); // Initialize

  // -- React State (For Rendering) --
  const [words, setWords] = useState<FallingWord[]>([]);
  const [input, setInput] = useState('');
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  // -- Refs (For Game Loop Logic) --
  // We use refs for values that change constantly in the loop to avoid stale closures
  const stateRef = useRef({
    isPlaying: false,
    gameOver: false,
    lives: 3,
    speed: 0.1,
    spawnTimer: 0,
    score: 0,
  });

  const requestRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);

  // Helper to create a word
  const createWord = (): FallingWord => ({
    id: Date.now() + Math.random(),
    text: WORD_LIST[Math.floor(Math.random() * WORD_LIST.length)],
    x: Math.floor(Math.random() * 80) + 5,
    y: -10,
  });

  // -- Start Game --
  const startGame = () => {
    // 1. Reset React State
    setIsPlaying(true);
    setGameOver(false);
    setScore(0);
    setLives(3);
    setInput('');
    setWords([createWord()]); // Spawn first word immediately

    // 2. Reset Game Loop Refs
    stateRef.current = {
      isPlaying: true,
      gameOver: false,
      lives: 3,
      speed: 0.05, // Initial speed
      spawnTimer: 0, // Reset timer
      score: 0,
    };

    lastTimeRef.current = performance.now();

    // 3. Start Loop
    if (requestRef.current) cancelAnimationFrame(requestRef.current);
    requestRef.current = requestAnimationFrame(gameLoop);
  };

  // -- End Game --
  const endGame = () => {
    stateRef.current.isPlaying = false;
    stateRef.current.gameOver = true;

    // Sync refs to state one last time
    setIsPlaying(false);
    setGameOver(true);

    if (requestRef.current) cancelAnimationFrame(requestRef.current);

    // Save Score
    saveGameScore('fallingWordsHighScore', stateRef.current.score);
    playSound('gameover'); // Play Game Over
    saveGameScore('fallingWordsHighScore', stateRef.current.score);
  };

  // -- The Game Loop --
  const gameLoop = (time: number) => {
    // Calculate delta time (optional, but good for smoothness)
    // const deltaTime = time - (lastTimeRef.current || time);
    lastTimeRef.current = time;

    if (!stateRef.current.isPlaying || stateRef.current.gameOver) return;

    // 1. Update Word Positions via functional state update
    setWords((prevWords) => {
      const newWords = prevWords.map((w) => ({
        ...w,
        y: w.y + stateRef.current.speed,
      }));

      // 2. Check for Missed Words (Bottom of screen)
      const missed = newWords.filter((w) => w.y > 100);

      if (missed.length > 0) {
        stateRef.current.lives -= missed.length;
        setLives(stateRef.current.lives);
        playSound('error'); // Play Error on miss

        if (stateRef.current.lives <= 0) {
          endGame();
          return newWords;
        }
        return newWords.filter((w) => w.y <= 100);
      }

      return newWords;
    });

    // 3. Spawning Logic
    stateRef.current.spawnTimer += 1;
    if (stateRef.current.spawnTimer > 120) {
      setWords((prev) => [...prev, createWord()]);
      stateRef.current.spawnTimer = 0;
      stateRef.current.speed += 0.002; // Increase difficulty
    }

    // 4. Request Next Frame
    requestRef.current = requestAnimationFrame(gameLoop);
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, []);

  // -- Input Handler --
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setInput(val);
    const matchIndex = words.findIndex((w) => w.text === val.trim());

    if (matchIndex !== -1) {
      // Update Ref Score
      const points = 10 + Math.floor(stateRef.current.speed * 100);
      stateRef.current.score += points;

      playSound('pop'); // Play Pop on match

      // Update UI
      setScore(stateRef.current.score);
      setWords((prev) => prev.filter((_, i) => i !== matchIndex));
      setInput('');
    }
  };

  return (
    <div className="h-[calc(100vh-100px)] flex flex-col relative overflow-hidden bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800">
      {/* HUD */}
      <div className="absolute top-0 left-0 w-full p-4 flex justify-between items-center z-20 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-b dark:border-slate-800">
        <div className="flex gap-6">
          <div className="flex items-center gap-2 text-red-500 font-bold text-xl">
            <Heart className="fill-current h-6 w-6" /> {lives}
          </div>
          <div className="text-xl font-bold dark:text-white">
            Score: {score}
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-500 font-medium">
            <Trophy className="h-4 w-4 text-amber-500" /> Best:{' '}
            {progress.games?.fallingWordsHighScore || 0}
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

      {/* Game Area */}
      <div className="flex-1 relative">
        {/* Start Screen */}
        {!isPlaying && !gameOver && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/10 z-10">
            <Button
              size="lg"
              onClick={startGame}
              className="text-xl px-12 py-8 bg-emerald-600 hover:bg-emerald-700 text-white shadow-xl scale-110"
            >
              Start Game
            </Button>
          </div>
        )}

        {/* Game Over Screen */}
        {gameOver && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 z-30 backdrop-blur-sm text-white animate-in fade-in">
            <h2 className="text-4xl font-black mb-4">GAME OVER</h2>
            <p className="text-2xl mb-2">Final Score: {score}</p>
            <p className="text-sm text-slate-300 mb-8">
              High Score:{' '}
              {Math.max(score, progress.games?.fallingWordsHighScore || 0)}
            </p>
            <div className="flex gap-4">
              <Button variant="secondary" onClick={onExit}>
                Exit
              </Button>
              <Button
                className="bg-emerald-600 hover:bg-emerald-700 text-white"
                onClick={startGame}
              >
                <RefreshCcw className="mr-2 h-4 w-4" /> Try Again
              </Button>
            </div>
          </div>
        )}

        {/* Falling Words Rendering */}
        {words.map((word) => (
          <div
            key={word.id}
            className="absolute px-3 py-1 bg-white dark:bg-slate-800 rounded shadow-md border border-slate-200 dark:border-slate-700 font-bold text-slate-800 dark:text-white transition-transform will-change-transform"
            style={{
              left: `${word.x}%`,
              top: `${word.y}%`,
              borderColor:
                word.text.startsWith(input) && input.length > 0
                  ? '#10b981'
                  : '',
            }}
          >
            {word.text.startsWith(input) && input.length > 0 ? (
              <>
                <span className="text-emerald-500">{input}</span>
                <span>{word.text.slice(input.length)}</span>
              </>
            ) : (
              word.text
            )}
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white dark:bg-slate-900 border-t dark:border-slate-800 z-20">
        <input
          autoFocus
          type="text"
          value={input}
          onChange={handleInputChange}
          className="w-full text-center text-2xl p-2 rounded-lg border-2 border-emerald-500 focus:outline-none focus:ring-4 focus:ring-emerald-500/20 bg-transparent dark:text-white"
          placeholder="Type falling words here..."
          disabled={gameOver || !isPlaying}
        />
      </div>
    </div>
  );
};
