import { useState, useEffect, useCallback, useRef } from 'react';
import { useSoundEffects } from '@/hooks/useSoundEffects'; // Import Sound Hook

export const useTypingEngine = (text: string, timeLimit?: number) => {
  const { playSound } = useSoundEffects(); // Initialize
  const [input, setInput] = useState('');
  const [startTime, setStartTime] = useState<number | null>(null);
  const [endTime, setEndTime] = useState<number | null>(null);
  const [errors, setErrors] = useState(0);
  const [missedKeys, setMissedKeys] = useState<Record<string, number>>({});

  const [elapsedTime, setElapsedTime] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const isTimeUp = timeLimit ? elapsedTime >= timeLimit : false;
  const isFinished = input.length === text.length || isTimeUp;

  // Stop timer when finished
  useEffect(() => {
    if (isFinished && timerRef.current) {
      clearInterval(timerRef.current);
      if (!endTime) setEndTime(Date.now());
    }
  }, [isFinished, endTime]);

  // Run timer
  useEffect(() => {
    if (startTime && !endTime && !isFinished) {
      timerRef.current = setInterval(() => {
        setElapsedTime((prev) => prev + 1);
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [startTime, endTime, isFinished]);

  const handleInput = useCallback(
    (val: string) => {
      if (isFinished) return;

      if (!startTime) {
        setStartTime(Date.now());
      }

      // Logic to detect character addition vs backspace
      if (val.length > input.length) {
        // User typed a character
        const charIndex = val.length - 1;
        const targetChar = text[charIndex];

        if (val[charIndex] !== targetChar) {
          setErrors((prev) => prev + 1);
          setMissedKeys((prev) => ({
            ...prev,
            [targetChar]: (prev[targetChar] || 0) + 1,
          }));
          playSound('error'); // ERROR SOUND
        } else {
          playSound('click'); // CLICK SOUND
        }
      }

      setInput(val);
    },
    [input, startTime, text, isFinished, playSound]
  );

  const calculateStats = () => {
    const duration = elapsedTime === 0 ? 1 : elapsedTime;
    const timeInMinutes = duration / 60;

    const grossWpm = input.length / 5 / timeInMinutes;
    const netWpm = Math.max(0, grossWpm - errors / timeInMinutes);

    const accuracy =
      input.length > 0
        ? Math.max(0, ((input.length - errors) / input.length) * 100)
        : 100;

    return {
      wpm: Math.round(netWpm),
      accuracy: Math.round(accuracy),
      errors,
      missedKeys,
      duration, // Return duration
    };
  };

  const reset = () => {
    setInput('');
    setStartTime(null);
    setEndTime(null);
    setErrors(0);
    setElapsedTime(0);
    setMissedKeys({});
  };

  return {
    input,
    handleInput,
    stats: calculateStats(),
    isFinished,
    reset,
    timeLeft: timeLimit ? Math.max(0, timeLimit - elapsedTime) : null,
  };
};
