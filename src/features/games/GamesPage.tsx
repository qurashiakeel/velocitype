import { useState } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CloudRain, Zap, Trophy, Skull, Target } from 'lucide-react';
import { FallingWordsGame } from './FallingWordsGame';
import { WordRaceGame } from './WordRaceGame';
import { SuddenDeathGame } from './SuddenDeathGame';
import { NinjaKeysGame } from './NinjaKeysGame';
import { useProgress } from '@/hooks/useProgress';

export const GamesPage = () => {
  const { progress } = useProgress();
  const [activeGame, setActiveGame] = useState<
    'falling' | 'race' | 'sudden' | 'ninja' | null
  >(null);

  if (activeGame === 'falling')
    return <FallingWordsGame onExit={() => setActiveGame(null)} />;
  if (activeGame === 'race')
    return <WordRaceGame onExit={() => setActiveGame(null)} />;
  if (activeGame === 'sudden')
    return <SuddenDeathGame onExit={() => setActiveGame(null)} />;
  if (activeGame === 'ninja')
    return <NinjaKeysGame onExit={() => setActiveGame(null)} />;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Typing Games
        </h2>
        <p className="text-slate-500 dark:text-slate-400">
          Make practice fun. Challenge yourself to beat your high scores.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Game 1 */}
        <Card
          className="hover:border-emerald-500 transition-all cursor-pointer dark:bg-slate-900 dark:border-slate-800 group"
          onClick={() => setActiveGame('falling')}
        >
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xl dark:text-white group-hover:text-emerald-500 transition-colors">
              Rain Drops
            </CardTitle>
            <CloudRain className="h-8 w-8 text-blue-500" />
          </CardHeader>
          <CardContent>
            <CardDescription className="mb-4 h-10">
              Words are falling from the sky! Type them quickly before they
              flood your screen.
            </CardDescription>
            <div className="flex justify-between items-center mt-4">
              <div className="flex items-center gap-1 text-sm text-slate-500 dark:text-slate-400">
                <Trophy className="h-4 w-4 text-amber-500" />
                <span>
                  High Score:{' '}
                  <span className="font-bold text-slate-900 dark:text-white">
                    {progress.games?.fallingWordsHighScore || 0}
                  </span>
                </span>
              </div>
              <Button
                size="sm"
                className="bg-emerald-600 hover:bg-emerald-700 text-white"
              >
                Play
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Game 2 */}
        <Card
          className="hover:border-orange-500 transition-all cursor-pointer dark:bg-slate-900 dark:border-slate-800 group"
          onClick={() => setActiveGame('race')}
        >
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xl dark:text-white group-hover:text-orange-500 transition-colors">
              Time Attack
            </CardTitle>
            <Zap className="h-8 w-8 text-orange-500" />
          </CardHeader>
          <CardContent>
            <CardDescription className="mb-4 h-10">
              Race against the clock. Type the word before the bar runs out.
            </CardDescription>
            <div className="flex justify-between items-center mt-4">
              <div className="flex items-center gap-1 text-sm text-slate-500 dark:text-slate-400">
                <Trophy className="h-4 w-4 text-amber-500" />
                <span>
                  High Score:{' '}
                  <span className="font-bold text-slate-900 dark:text-white">
                    {progress.games?.timeAttackHighScore || 0}
                  </span>
                </span>
              </div>
              <Button
                size="sm"
                className="bg-orange-600 hover:bg-orange-700 text-white"
              >
                Play
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Game 3 */}
        <Card
          className="hover:border-purple-500 transition-all cursor-pointer dark:bg-slate-900 dark:border-slate-800 group"
          onClick={() => setActiveGame('sudden')}
        >
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xl dark:text-white group-hover:text-purple-500 transition-colors">
              Sudden Death
            </CardTitle>
            <Skull className="h-8 w-8 text-purple-600" />
          </CardHeader>
          <CardContent>
            <CardDescription className="mb-4 h-10">
              One wrong letter and it's game over. How long can you survive?
            </CardDescription>
            <div className="flex justify-between items-center mt-4">
              <div className="flex items-center gap-1 text-sm text-slate-500 dark:text-slate-400">
                <Trophy className="h-4 w-4 text-amber-500" />
                <span>
                  Best Streak:{' '}
                  <span className="font-bold text-slate-900 dark:text-white">
                    {progress.games?.suddenDeathHighScore || 0}
                  </span>
                </span>
              </div>
              <Button
                size="sm"
                className="bg-purple-700 hover:bg-purple-800 text-white"
              >
                Play
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Game 4 */}
        <Card
          className="hover:border-pink-500 transition-all cursor-pointer dark:bg-slate-900 dark:border-slate-800 group"
          onClick={() => setActiveGame('ninja')}
        >
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xl dark:text-white group-hover:text-pink-500 transition-colors">
              Ninja Keys
            </CardTitle>
            <Target className="h-8 w-8 text-pink-600" />
          </CardHeader>
          <CardContent>
            <CardDescription className="mb-4 h-10">
              Pure reflex test. Press the specific key shown instantly.
            </CardDescription>
            <div className="flex justify-between items-center mt-4">
              <div className="flex items-center gap-1 text-sm text-slate-500 dark:text-slate-400">
                <Trophy className="h-4 w-4 text-amber-500" />
                <span>
                  High Score:{' '}
                  <span className="font-bold text-slate-900 dark:text-white">
                    {progress.games?.ninjaKeysHighScore || 0}
                  </span>
                </span>
              </div>
              <Button
                size="sm"
                className="bg-pink-700 hover:bg-pink-800 text-white"
              >
                Play
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
