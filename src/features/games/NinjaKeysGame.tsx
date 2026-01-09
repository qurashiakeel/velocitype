import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Target, RefreshCcw, X, Trophy } from 'lucide-react';
import { useProgress } from '@/hooks/useProgress';

const KEYS = "abcdefghijklmnopqrstuvwxyz";

export const NinjaKeysGame = ({ onExit }: { onExit: () => void }) => {
  const { progress, saveGameScore } = useProgress();
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [targetKey, setTargetKey] = useState('');
  const [gameOver, setGameOver] = useState(false);
  const [timeLeft, setTimeLeft] = useState(2000); 

  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    if (isPlaying && !gameOver) {
      timer = setInterval(() => {
        setTimeLeft(prev => {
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

  // Listen for physical key presses
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
        if (!isPlaying || gameOver) return;
        
        if (e.key.toLowerCase() === targetKey) {
            setScore(s => s + 1);
            nextKey();
        } else {
            // Wrong key penalty: Remove time
            setTimeLeft(prev => Math.max(0, prev - 500));
        }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlaying, gameOver, targetKey]);

  const startGame = () => {
    setIsPlaying(true);
    setGameOver(false);
    setScore(0);
    nextKey();
  };

  const nextKey = () => {
    setTargetKey(KEYS[Math.floor(Math.random() * KEYS.length)]);
    // Timer resets but gets shorter
    setTimeLeft(Math.max(600, 2000 - (score * 20))); 
  };

  const endGame = () => {
    setGameOver(true);
    setIsPlaying(false);
    saveGameScore('ninjaKeysHighScore', score);
  };

  return (
    <div className="h-[calc(100vh-100px)] flex flex-col items-center justify-center relative bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800">
       
       <div className="absolute top-0 left-0 w-full p-4 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-xl font-bold dark:text-white">
                <Target className="text-pink-600 fill-current" />
                Score: {score}
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-500 font-medium">
                 <Trophy className="h-4 w-4 text-amber-500" /> Best: {progress.games?.ninjaKeysHighScore || 0}
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onExit} className="dark:text-white">
             <X className="h-6 w-6" />
          </Button>
      </div>

      <div className="w-full max-w-md text-center">
          {!isPlaying && !gameOver && (
              <div className="animate-in zoom-in-50">
                  <Target className="h-24 w-24 text-pink-600 mx-auto mb-6" />
                  <h2 className="text-3xl font-bold dark:text-white mb-2">Ninja Keys</h2>
                  <p className="text-slate-500 mb-8">Press the displayed key instantly.</p>
                  <Button size="lg" onClick={startGame} className="text-xl px-12 py-6 bg-pink-700 hover:bg-pink-800 text-white">
                     Start Training
                  </Button>
              </div>
          )}

          {isPlaying && (
              <div className="space-y-12">
                  <div className="relative h-48 w-48 mx-auto flex items-center justify-center bg-white dark:bg-slate-900 rounded-full border-8 border-slate-200 dark:border-slate-800 shadow-xl">
                      <span className="text-8xl font-black text-slate-900 dark:text-white uppercase pb-4">
                          {targetKey}
                      </span>
                      {/* Circular Progress Border hack or simple bar below */}
                      <div className="absolute -bottom-10 left-0 w-full h-4 bg-slate-200 rounded-full overflow-hidden">
                          <div 
                             className="h-full bg-pink-600" 
                             style={{ width: `${(timeLeft / (Math.max(600, 2000 - (score * 20)))) * 100}%` }}
                          />
                      </div>
                  </div>
                  <p className="text-slate-500">Press the key!</p>
              </div>
          )}

          {gameOver && (
               <div className="animate-in zoom-in-50">
                    <h2 className="text-4xl font-black text-slate-800 dark:text-white mb-2">TOO SLOW!</h2>
                    <p className="text-2xl mb-8 dark:text-slate-400">Score: <span className="font-bold text-pink-600">{score}</span></p>
                    <div className="flex justify-center gap-4">
                        <Button variant="secondary" onClick={onExit}>Exit</Button>
                        <Button className="bg-pink-700 hover:bg-pink-800 text-white" onClick={startGame}>
                            <RefreshCcw className="mr-2 h-4 w-4" /> Retry
                        </Button>
                    </div>
                </div>
          )}
      </div>
    </div>
  );
};
