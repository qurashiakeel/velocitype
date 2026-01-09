import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Play, Trophy, Target, Zap, ArrowRight, Activity } from 'lucide-react';
import { useProgress } from '@/hooks/useProgress';
import { COURSE_LESSONS } from '@/lib/course-content';

// Props to allow navigation from the dashboard buttons
interface DashboardPageProps {
  onNavigate: (page: any) => void;
}

export const DashboardPage = ({ onNavigate }: DashboardPageProps) => {
  const { progress } = useProgress();

  // 1. Calculate Next Lesson
  const maxUnlockedId = progress.completedLessons.reduce(
    (max, item) => Math.max(max, item.lessonId),
    0
  );

  // The next lesson is max + 1, clamped to total lessons
  const nextLessonId = Math.min(maxUnlockedId + 1, COURSE_LESSONS.length);
  const nextLesson =
    COURSE_LESSONS.find((l) => l.id === nextLessonId) || COURSE_LESSONS[0];

  // Calculate Course Completion %
  const courseProgress = Math.round(
    (progress.completedLessons.length / COURSE_LESSONS.length) * 100
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            {progress.userName && progress.userName !== 'Guest User'
              ? `Welcome back, ${progress.userName}! 👋`
              : 'Welcome, Guest! 👋'}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            You're making great progress. Ready to boost your typing speed?
          </p>
        </div>
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={() => onNavigate('test')}
            className="dark:text-slate-200"
          >
            Take a Test
          </Button>
          <Button
            onClick={() => onNavigate('stats')}
            className="bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
          >
            View Stats
          </Button>
        </div>
      </div>

      {/* Hero Card: Continue Learning */}
      <Card className="border-emerald-100 bg-gradient-to-br from-emerald-50 to-white dark:from-emerald-950/20 dark:to-slate-900 dark:border-slate-800">
        <CardContent className="p-8">
          <div className="flex flex-col md:flex-row justify-between gap-6 items-center">
            <div className="space-y-4 flex-1">
              <div className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-800 dark:border-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300">
                <Zap className="mr-2 h-4 w-4" />
                Current Goal: {nextLesson.minWpm} WPM
              </div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                {nextLesson.id === 1 && progress.completedLessons.length === 0
                  ? 'Start Your Journey'
                  : 'Continue Learning'}
              </h2>
              <div className="space-y-1">
                <p className="text-xl font-medium text-slate-700 dark:text-slate-300">
                  Lesson {nextLesson.id}: {nextLesson.title}
                </p>
                <p className="text-slate-500 dark:text-slate-400">
                  {nextLesson.description}
                </p>
              </div>
              <Button
                size="lg"
                onClick={() => onNavigate('course')}
                className="bg-emerald-600 hover:bg-emerald-700 text-white mt-4 shadow-lg shadow-emerald-600/20"
              >
                <Play className="mr-2 h-5 w-5 fill-current" />
                {progress.completedLessons.length === 0
                  ? 'Start Lesson 1'
                  : 'Resume Course'}
              </Button>
            </div>

            {/* Circular Progress (Visual Only) */}
            <div className="relative h-32 w-32 hidden md:flex items-center justify-center rounded-full border-8 border-slate-100 dark:border-slate-800">
              <div className="absolute inset-0 flex items-center justify-center flex-col">
                <span className="text-2xl font-bold text-slate-900 dark:text-white">
                  {courseProgress}%
                </span>
                <span className="text-xs text-slate-500 uppercase font-semibold">
                  Complete
                </span>
              </div>
              {/* We could use an SVG circle here for real progress, but border is fine for now */}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="dark:bg-slate-900 dark:border-slate-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium dark:text-slate-300">
              Avg. Speed
            </CardTitle>
            <Activity className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold dark:text-white">
              {progress.globalStats.averageWpm} WPM
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {progress.globalStats.highestWpm > 0
                ? `Best: ${progress.globalStats.highestWpm} WPM`
                : 'Keep practicing!'}
            </p>
          </CardContent>
        </Card>

        <Card className="dark:bg-slate-900 dark:border-slate-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium dark:text-slate-300">
              Accuracy
            </CardTitle>
            <Target className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            {/* Calculate avg accuracy roughly */}
            {(() => {
              const totalAcc = progress.completedLessons.reduce(
                (acc, l) => acc + l.bestAccuracy,
                0
              );
              const avgAcc = progress.completedLessons.length
                ? Math.round(totalAcc / progress.completedLessons.length)
                : 0;
              return (
                <>
                  <div className="text-2xl font-bold dark:text-white">
                    {avgAcc}%
                  </div>
                  <Progress value={avgAcc} className="h-2 mt-2" />
                </>
              );
            })()}
          </CardContent>
        </Card>

        <Card className="dark:bg-slate-900 dark:border-slate-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium dark:text-slate-300">
              Lessons Completed
            </CardTitle>
            <Trophy className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold dark:text-white">
              {progress.completedLessons.length}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              out of {COURSE_LESSONS.length} total lessons
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity / Next Steps */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Weak Keys Teaser */}
        <Card className="dark:bg-slate-900 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="dark:text-white">Needs Improvement</CardTitle>
            <CardDescription>Keys you missed most frequently.</CardDescription>
          </CardHeader>
          <CardContent>
            {Object.keys(progress.globalStats.keysPracticed).length > 0 ? (
              <div className="flex gap-3">
                {Object.entries(progress.globalStats.keysPracticed)
                  .sort(([, a], [, b]) => b - a)
                  .slice(0, 5)
                  .map(([key]) => (
                    <div
                      key={key}
                      className="h-10 w-10 rounded bg-red-100 dark:bg-red-900/30 flex items-center justify-center font-bold text-red-600 dark:text-red-400 uppercase"
                    >
                      {key}
                    </div>
                  ))}
              </div>
            ) : (
              <div className="text-sm text-slate-500 italic">
                No data yet. Complete a lesson!
              </div>
            )}
            <Button
              variant="link"
              onClick={() => onNavigate('review')}
              className="px-0 mt-2 text-emerald-600 dark:text-emerald-400"
            >
              Go to Review Drill <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </CardContent>
        </Card>

        {/* Quick Links */}
        <Card className="dark:bg-slate-900 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="dark:text-white">Quick Links</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button
              variant="outline"
              className="w-full justify-start dark:text-slate-300"
              onClick={() => onNavigate('games')}
            >
              🎮 Play Typing Games
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start dark:text-slate-300"
              onClick={() => onNavigate('settings')}
            >
              ⚙️ Settings
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
