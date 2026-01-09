import { useState } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertTriangle, CheckCircle2, Play } from 'lucide-react';
import { useProgress } from '@/hooks/useProgress';
import { TypingArea } from '@/features/engine/TypingArea';

export const ReviewPage = () => {
  const { progress } = useProgress();
  const [isDrillActive, setIsDrillActive] = useState(false);

  // 1. Analyze Keys: Convert object to array and sort by error count
  const badKeys = Object.entries(progress.globalStats.keysPracticed)
    .sort(([, a], [, b]) => b - a) // Sort descending by error count
    .slice(0, 5); // Top 5 worst keys

  // 2. Generate Drill Text based on bad keys
  const generateDrillText = () => {
    if (badKeys.length === 0)
      return 'The quick brown fox jumps over the lazy dog.';

    const keys = badKeys.map(([key]) => key);
    let drill = '';
    // Create 10 words heavily featuring the bad keys
    for (let i = 0; i < 10; i++) {
      drill += keys.join('') + ' ';
      drill += keys.reverse().join('') + ' ';
    }
    return drill.trim();
  };

  const drillText = generateDrillText();

  // If user is currently doing the drill, show the typing area
  if (isDrillActive) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight dark:text-white">
            Smart Review Drill
          </h2>
          <Button variant="outline" onClick={() => setIsDrillActive(false)}>
            Exit Drill
          </Button>
        </div>
        <TypingArea
          text={drillText}
          title="Difficult Keys Drill"
          onComplete={() => {}} // Optional: maybe celebrate?
        />
      </div>
    );
  }

  // Otherwise, show the Dashboard
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Review Module
        </h2>
        <p className="text-slate-500 dark:text-slate-400">
          We analyze your typing patterns to identify and fix your weak points.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {/* Status Card */}
        <Card className="col-span-2 dark:bg-slate-900 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="dark:text-white">
              Your Difficult Keys
            </CardTitle>
            <CardDescription>
              Keys you miss most frequently during lessons.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {badKeys.length > 0 ? (
              <div className="flex gap-4 py-4">
                {badKeys.map(([key, count]) => (
                  <div key={key} className="flex flex-col items-center gap-2">
                    <div className="h-14 w-14 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center text-2xl font-bold text-red-600 dark:text-red-400 border-2 border-red-200 dark:border-red-900">
                      {key.toUpperCase()}
                    </div>
                    <span className="text-xs text-slate-500 font-medium">
                      {count} miss
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex items-center gap-4 py-8 text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-8 w-8" />
                <p className="font-medium">
                  No difficult keys detected yet! Keep typing.
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Action Card */}
        <Card className="dark:bg-slate-900 dark:border-slate-800 border-emerald-100 bg-emerald-50/50 dark:bg-slate-900">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 dark:text-white">
              <AlertTriangle className="h-5 w-5 text-orange-500" />
              Recommended Drill
            </CardTitle>
            <CardDescription>
              Custom exercise generated for you.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
              {badKeys.length > 0
                ? `We created a lesson focusing on: ${badKeys
                    .map((k) => k[0].toUpperCase())
                    .join(', ')}`
                : 'General accuracy practice drill.'}
            </p>
            <Button
              onClick={() => setIsDrillActive(true)}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
            >
              <Play className="h-4 w-4 mr-2" />
              Start Review Drill
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
