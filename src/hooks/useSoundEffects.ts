import { useCallback } from 'react';
import { useProgress } from './useProgress';

export const useSoundEffects = () => {
  const { progress } = useProgress();
  const isEnabled = progress.settings.soundEnabled;

  const playSound = useCallback(
    (type: 'click' | 'error' | 'success' | 'pop' | 'gameover') => {
      if (!isEnabled) return;

      const audio = new Audio(`/sounds/${type}.mp3`);

      // Volume adjustments per sound type if needed
      if (type === 'click') audio.volume = 0.4; // Click shouldn't be too loud
      else if (type === 'error') audio.volume = 0.3;
      else audio.volume = 0.5;

      audio.currentTime = 0; // Allow rapid fire
      audio.play().catch((e) => console.warn('Audio play failed', e));
    },
    [isEnabled]
  );

  return { playSound };
};
