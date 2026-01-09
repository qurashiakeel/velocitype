import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { RefreshCcw, Save, ArrowRight } from 'lucide-react';
import type { SessionStats } from '@/lib/types';

interface ResultModalProps {
  isOpen: boolean;
  onClose: () => void;
  stats: SessionStats;
  onRetry: () => void;
  onNext?: () => void;
  isTest?: boolean;
}

export const ResultModal = ({
  isOpen,
  onClose,
  stats,
  onRetry,
  onNext,
  isTest,
}: ResultModalProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl font-bold dark:text-white">
            {isTest ? 'Test Completed!' : 'Lesson Complete!'}
          </DialogTitle>
        </DialogHeader>

        <div className="flex flex-col items-center justify-center py-6 space-y-6">
          <div className="h-24 w-24 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center text-emerald-600 dark:text-emerald-400 animate-in zoom-in-50 duration-300">
            <Save className="h-10 w-10" />
          </div>

          <div className="grid grid-cols-2 gap-8 text-center w-full">
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold">
                Speed
              </p>
              <p className="text-4xl font-black text-slate-800 dark:text-white">
                {stats.wpm}{' '}
                <span className="text-base font-normal text-slate-400">
                  WPM
                </span>
              </p>
            </div>
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold">
                Accuracy
              </p>
              <p className="text-4xl font-black text-slate-800 dark:text-white">
                {stats.accuracy}
                <span className="text-2xl">%</span>
              </p>
            </div>
          </div>

          <div className="flex justify-center gap-6 text-sm text-slate-500 dark:text-slate-400">
            <span>
              Errors: <b className="text-red-500">{stats.errors}</b>
            </span>
            <span>
              Time: <b>{Math.round(stats.totalTime || 0)}s</b>
            </span>
          </div>
        </div>

        <DialogFooter className="sm:justify-center gap-2">
          <Button
            variant="outline"
            onClick={onRetry}
            className="dark:text-white dark:bg-slate-800 dark:hover:bg-slate-700"
          >
            <RefreshCcw className="h-4 w-4 mr-2" />
            Retry
          </Button>

          <Button
            className="bg-emerald-600 hover:bg-emerald-700 text-white"
            onClick={() => {
              if (onNext) onNext();
              onClose();
            }}
          >
            {isTest ? 'Close Results' : 'Next Lesson'}
            {!isTest && <ArrowRight className="h-4 w-4 ml-2" />}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
