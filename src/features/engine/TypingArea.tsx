import { useRef, useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { RefreshCcw, Timer, Zap, Target, Clock, BarChart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTypingEngine } from './useTypingEngine';
import { useProgress } from '@/hooks/useProgress';
import { ResultModal } from '@/components/common/ResultModal';
import { useSoundEffects } from '@/hooks/useSoundEffects'; // Import Sound Hook

interface TypingAreaProps {
  lessonId?: number;
  title?: string;
  text: string;
  timeLimit?: number;
  onComplete?: () => void;
  onNextLesson?: () => void;
}

export const TypingArea = ({
  lessonId = 0,
  title = 'Practice Mode',
  text,
  timeLimit,
  onComplete,
  onNextLesson,
}: TypingAreaProps) => {
  // 1. Initialize Hooks
  const { playSound } = useSoundEffects();
  const { input, handleInput, stats, isFinished, reset, timeLeft } =
    useTypingEngine(text, timeLimit);
  const { saveLessonResult } = useProgress();

  // 2. Local State
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const [isSaved, setIsSaved] = useState(false);
  const [showModal, setShowModal] = useState(false);

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Handle clicking anywhere on the card to focus input
  const handleClick = () => {
    inputRef.current?.focus();
  };

  // 3. Handle Completion (Save & Sound)
  useEffect(() => {
    if (isFinished && !isSaved) {
      // Save stats if it's a real lesson
      if (lessonId > 0) {
        saveLessonResult(lessonId, stats.wpm, stats.accuracy, stats.missedKeys);
      }

      setIsSaved(true);
      setShowModal(true);

      // Play Sound based on result
      if (stats.accuracy >= 90) {
        playSound('success');
      } else {
        playSound('gameover'); // Or 'error' if preferred
      }

      if (onComplete) onComplete();
    }
  }, [
    isFinished,
    isSaved,
    stats,
    saveLessonResult,
    lessonId,
    onComplete,
    playSound,
  ]);

  // Reset handler
  const handleReset = () => {
    reset();
    setIsSaved(false);
    setShowModal(false);
    setTimeout(() => inputRef.current?.focus(), 10);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Result Modal */}
      <ResultModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        stats={{ ...stats, totalTime: stats.duration, difficultKeys: [] }}
        onRetry={handleReset}
        onNext={onNextLesson}
        isTest={lessonId === 0}
      />

      {/* Stats Header */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="dark:bg-slate-900 dark:border-slate-800">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="p-3 bg-emerald-100 dark:bg-emerald-900/30 rounded-full text-emerald-600 dark:text-emerald-400">
              <Zap className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                Speed
              </p>
              <h3 className="text-2xl font-bold dark:text-white">
                {stats.wpm}{' '}
                <span className="text-sm text-slate-400 font-normal">WPM</span>
              </h3>
            </div>
          </CardContent>
        </Card>
        <Card className="dark:bg-slate-900 dark:border-slate-800">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-full text-blue-600 dark:text-blue-400">
              <Target className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                Accuracy
              </p>
              <h3 className="text-2xl font-bold dark:text-white">
                {stats.accuracy}%
              </h3>
            </div>
          </CardContent>
        </Card>
        <Card className="dark:bg-slate-900 dark:border-slate-800">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="p-3 bg-orange-100 dark:bg-orange-900/30 rounded-full text-orange-600 dark:text-orange-400">
              {timeLimit ? (
                <Clock className="h-6 w-6" />
              ) : (
                <Timer className="h-6 w-6" />
              )}
            </div>
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                {timeLimit ? 'Time Left' : 'Errors'}
              </p>
              <h3
                className={`text-2xl font-bold dark:text-white ${
                  timeLimit && timeLeft && timeLeft < 10
                    ? 'text-red-500 animate-pulse'
                    : ''
                }`}
              >
                {timeLimit ? `${timeLeft}s` : stats.errors}
              </h3>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Typing Box */}
      <Card className="relative overflow-hidden border-2 border-slate-200 dark:border-slate-800 shadow-sm transition-all hover:border-emerald-200 dark:hover:border-emerald-800 dark:bg-slate-900">
        <CardHeader className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-800 py-3">
          <div className="flex justify-between items-center">
            <CardTitle className="text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              {title}
            </CardTitle>

            <div className="flex gap-2">
              {isFinished && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowModal(true)}
                  className="text-emerald-600 border-emerald-200 hover:bg-emerald-50 dark:bg-slate-800 dark:text-emerald-400 dark:border-emerald-900"
                >
                  <BarChart className="h-4 w-4 mr-2" />
                  View Results
                </Button>
              )}

              <Button
                variant="ghost"
                size="sm"
                onClick={handleReset}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <RefreshCcw className="h-4 w-4 mr-2" />
                Restart
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          <div
            className="relative min-h-[200px] p-8 text-2xl font-mono leading-relaxed outline-none cursor-text"
            onClick={handleClick}
          >
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => handleInput(e.target.value)}
              className="absolute opacity-0 top-0 left-0 w-full h-full cursor-default resize-none"
              autoFocus
              spellCheck={false}
            />

            <div className="select-none pointer-events-none whitespace-pre-wrap break-words">
              {text.split('').map((char, index) => {
                let colorClass = 'text-slate-400 dark:text-slate-600';
                let bgClass = 'bg-transparent';

                if (index < input.length) {
                  if (input[index] === char) {
                    colorClass = 'text-slate-800 dark:text-slate-100';
                  } else {
                    colorClass = 'text-red-500 dark:text-red-400';
                    bgClass = 'bg-red-50 dark:bg-red-900/20';
                  }
                } else if (index === input.length) {
                  bgClass =
                    'bg-emerald-200 dark:bg-emerald-800 animate-pulse border-b-2 border-emerald-500';
                  colorClass = 'text-slate-800 dark:text-slate-100';
                }

                return (
                  <span
                    key={index}
                    className={`${colorClass} ${bgClass} rounded-sm transition-colors duration-75`}
                  >
                    {char}
                  </span>
                );
              })}
            </div>
          </div>
        </CardContent>

        <div className="absolute bottom-0 left-0 w-full">
          <Progress
            value={(input.length / text.length) * 100}
            className="h-1 rounded-none"
          />
        </div>
      </Card>
    </div>
  );
};
