import { useState } from 'react';
import { TypingArea } from '@/features/engine/TypingArea';
import { COURSE_LESSONS } from '@/lib/course-content';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2, Lock, PlayCircle } from 'lucide-react';
import { useProgress } from '@/hooks/useProgress';

export const CoursePage = () => {
  const { progress } = useProgress();

  // 1. Calculate the "High Water Mark" - the highest lesson the user has unlocked.
  // We find the highest lesson ID completed, and add 1 to get the next playable lesson.
  const maxUnlockedId =
    progress.completedLessons.reduce(
      (max, item) => Math.max(max, item.lessonId),
      0
    ) + 1;

  // 2. Set the initial active lesson.
  // We default to the furthest unlocked lesson (so you pick up where you left off),
  // but cap it at the total number of lessons available.
  const [activeLessonId, setActiveLessonId] = useState(() => {
    return Math.min(maxUnlockedId, COURSE_LESSONS.length);
  });

  const activeLesson =
    COURSE_LESSONS.find((l) => l.id === activeLessonId) || COURSE_LESSONS[0];

  const handleNextLesson = () => {
    if (activeLessonId < COURSE_LESSONS.length) {
      setActiveLessonId((prev) => prev + 1);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      {/* Sidebar: Lesson List */}
      <div className="lg:col-span-1 space-y-4 h-[calc(100vh-140px)] overflow-y-auto pr-2">
        <h3 className="font-bold text-lg dark:text-white">Curriculum</h3>
        <div className="space-y-2">
          {COURSE_LESSONS.map((lesson) => {
            const isCompleted = progress.completedLessons.some(
              (l) => l.lessonId === lesson.id
            );
            const isActive = lesson.id === activeLessonId;

            // FIX: Lock based on maxUnlockedId, NOT activeLessonId.
            // A lesson is locked if its ID is higher than your max unlocked level.
            const isLocked = lesson.id > maxUnlockedId;

            return (
              <Card
                key={lesson.id}
                onClick={() => !isLocked && setActiveLessonId(lesson.id)}
                className={`
                  cursor-pointer transition-all border-l-4
                  ${
                    isActive
                      ? 'border-l-emerald-500 bg-emerald-50 dark:bg-emerald-900/20'
                      : 'border-l-transparent dark:bg-slate-900 dark:border-slate-800'
                  }
                  ${
                    isLocked
                      ? 'opacity-50 cursor-not-allowed'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800'
                  }
                `}
              >
                <CardContent className="px-4 flex items-center gap-3">
                  {isCompleted ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                  ) : isActive && !isLocked ? (
                    <PlayCircle className="h-5 w-5 text-emerald-600 animate-pulse" />
                  ) : isLocked ? (
                    <Lock className="h-4 w-4 text-slate-400" />
                  ) : (
                    <div className="h-4 w-4 rounded-full border-2 border-slate-300" /> // Open but not completed
                  )}
                  <div>
                    <p
                      className={`text-sm font-medium ${
                        isActive
                          ? 'text-emerald-900 dark:text-emerald-100'
                          : 'dark:text-slate-300'
                      }`}
                    >
                      {lesson.id}. {lesson.title}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Main: Typing Area */}
      <div className="lg:col-span-3">
        <div className="mb-6 animate-in fade-in slide-in-from-bottom-2">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Lesson {activeLesson.id}: {activeLesson.title}
          </h2>
          <p className="text-slate-500 dark:text-slate-400">
            {activeLesson.description}
          </p>
        </div>

        {/* Pass key={activeLesson.id} to force a remount when lesson changes.
            This ensures the timer and input reset cleanly.
        */}
        <TypingArea
          key={activeLesson.id}
          lessonId={activeLesson.id}
          title={`Lesson ${activeLesson.id}`}
          text={activeLesson.content}
          onNextLesson={handleNextLesson}
        />
      </div>
    </div>
  );
};
