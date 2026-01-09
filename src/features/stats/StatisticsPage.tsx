import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from 'recharts';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Trophy, Target, Clock, Activity } from 'lucide-react';
import { useProgress } from '@/hooks/useProgress';

export const StatisticsPage = () => {
  const { progress } = useProgress();

  // 1. Prepare Data for Charts
  const chartData = progress.completedLessons.map((lesson) => ({
    name: `Lesson ${lesson.lessonId}`,
    wpm: lesson.bestWpm,
    accuracy: lesson.bestAccuracy,
    date: new Date(lesson.completedAt).toLocaleDateString(),
  }));

  // 2. Calculate Aggregates
  const totalLessons = progress.completedLessons.length;
  const bestWpm = progress.globalStats.highestWpm;
  const avgWpm = progress.globalStats.averageWpm;
  const totalTimeMinutes = Math.round(
    (progress.globalStats.totalTimeTyped || 0) / 60
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Your Statistics
        </h2>
        <p className="text-slate-500 dark:text-slate-400">
          Track your improvement over time.
        </p>
      </div>

      {/* Overview Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="dark:bg-slate-900 dark:border-slate-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium dark:text-slate-200">
              Highest Speed
            </CardTitle>
            <Trophy className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold dark:text-white">
              {bestWpm} WPM
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Personal best
            </p>
          </CardContent>
        </Card>

        <Card className="dark:bg-slate-900 dark:border-slate-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium dark:text-slate-200">
              Average Speed
            </CardTitle>
            <Activity className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold dark:text-white">
              {avgWpm} WPM
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Across all lessons
            </p>
          </CardContent>
        </Card>

        <Card className="dark:bg-slate-900 dark:border-slate-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium dark:text-slate-200">
              Lessons Done
            </CardTitle>
            <Target className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold dark:text-white">
              {totalLessons}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Completed sessions
            </p>
          </CardContent>
        </Card>

        <Card className="dark:bg-slate-900 dark:border-slate-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium dark:text-slate-200">
              Est. Time
            </CardTitle>
            <Clock className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold dark:text-white">
              {totalTimeMinutes}m
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Total practice time
            </p>
          </CardContent>
        </Card>
      </div>

      {/* NEW: Game Stats Row */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
          Game High Scores
        </h3>
        <div className="grid gap-4 md:grid-cols-4">
          <Card className="dark:bg-slate-900 dark:border-slate-800 border-l-4 border-l-blue-500">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-500 dark:text-slate-400">
                Rain Drops
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold dark:text-white">
                {progress.games?.fallingWordsHighScore || 0}
              </div>
            </CardContent>
          </Card>
          <Card className="dark:bg-slate-900 dark:border-slate-800 border-l-4 border-l-orange-500">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-500 dark:text-slate-400">
                Time Attack
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold dark:text-white">
                {progress.games?.timeAttackHighScore || 0}
              </div>
            </CardContent>
          </Card>
          <Card className="dark:bg-slate-900 dark:border-slate-800 border-l-4 border-l-purple-500">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-500 dark:text-slate-400">
                Sudden Death
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold dark:text-white">
                {progress.games?.suddenDeathHighScore || 0}
              </div>
            </CardContent>
          </Card>
          <Card className="dark:bg-slate-900 dark:border-slate-800 border-l-4 border-l-pink-500">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-500 dark:text-slate-400">
                Ninja Keys
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold dark:text-white">
                {progress.games?.ninjaKeysHighScore || 0}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* WPM Trend */}
        <Card className="col-span-1 dark:bg-slate-900 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="dark:text-white">Speed Progress</CardTitle>
            <CardDescription>
              Words Per Minute over last lessons
            </CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <div className="h-[300px] w-full">
              {chartData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      className="stroke-slate-200 dark:stroke-slate-700"
                    />
                    <XAxis
                      dataKey="date"
                      className="text-xs"
                      stroke="#888888"
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis
                      className="text-xs"
                      stroke="#888888"
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(value) => `${value} wpm`}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'var(--background)',
                        borderRadius: '8px',
                        border: '1px solid var(--border)',
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="wpm"
                      stroke="#10b981" // Emerald-500
                      strokeWidth={2}
                      activeDot={{ r: 8 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-slate-400">
                  No data yet. Complete a lesson!
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Accuracy Trend */}
        <Card className="col-span-1 dark:bg-slate-900 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="dark:text-white">Accuracy Trend</CardTitle>
            <CardDescription>Consistency percentage over time</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <div className="h-[300px] w-full">
              {chartData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      className="stroke-slate-200 dark:stroke-slate-700"
                    />
                    <XAxis
                      dataKey="name"
                      className="text-xs"
                      stroke="#888888"
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis
                      domain={[0, 100]}
                      className="text-xs"
                      stroke="#888888"
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(value) => `${value}%`}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'var(--background)',
                        borderRadius: '8px',
                        border: '1px solid var(--border)',
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="accuracy"
                      stroke="#3b82f6" // Blue-500
                      fill="#3b82f6"
                      fillOpacity={0.2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-slate-400">
                  No data yet. Complete a lesson!
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
