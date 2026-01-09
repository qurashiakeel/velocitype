import { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { User, Volume2, Trash2, Monitor } from 'lucide-react';
import { useProgress } from '@/hooks/useProgress';
import { useTheme } from '@/components/theme-provider';

export const SettingsPage = () => {
  const { progress, updateName, updateSettings, resetProgress } = useProgress();
  const { setTheme } = useTheme();

  const [nameInput, setNameInput] = useState(progress.userName || '');

  // Debounce name update
  useEffect(() => {
    const timer = setTimeout(() => {
      if (nameInput !== progress.userName) {
        updateName(nameInput);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [nameInput, progress.userName, updateName]);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-3xl">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Settings
        </h2>
        <p className="text-slate-500 dark:text-slate-400">
          Manage your profile and preferences.
        </p>
      </div>

      {/* Profile Section */}
      <Card className="dark:bg-slate-900 dark:border-slate-800">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 dark:text-white">
            <User className="h-5 w-5 text-emerald-500" />
            Profile
          </CardTitle>
          <CardDescription>How you appear in the dashboard.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid w-full max-w-sm items-center gap-1.5">
            <Label htmlFor="name" className="dark:text-slate-300">
              Display Name
            </Label>
            <Input
              id="name"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="Enter your name"
              className="dark:bg-slate-800 dark:border-slate-700"
            />
          </div>
        </CardContent>
      </Card>

      {/* Preferences Section */}
      <Card className="dark:bg-slate-900 dark:border-slate-800">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 dark:text-white">
            <Monitor className="h-5 w-5 text-blue-500" />
            Appearance & Audio
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Theme Toggle */}
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-base dark:text-white">Dark Mode</Label>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Toggle between light and dark themes.
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setTheme('light')}
                className="dark:text-slate-300"
              >
                Light
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setTheme('dark')}
                className="dark:text-slate-300"
              >
                Dark
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setTheme('system')}
                className="dark:text-slate-300"
              >
                System
              </Button>
            </div>
          </div>

          <div className="h-[1px] bg-slate-100 dark:bg-slate-800" />

          {/* Sound Toggle */}
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <Label className="text-base dark:text-white">
                  Sound Effects
                </Label>
                <Volume2 className="h-4 w-4 text-slate-500" />
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Play clicks and error sounds while typing.
              </p>
            </div>
            <Switch
              checked={progress.settings?.soundEnabled}
              onCheckedChange={(checked) =>
                updateSettings({ soundEnabled: checked })
              }
            />
          </div>
        </CardContent>
      </Card>

      {/* Danger Zone */}
      <Card className="border-red-100 dark:border-red-900/30 bg-red-50/30 dark:bg-red-900/10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-red-600 dark:text-red-400">
            <Trash2 className="h-5 w-5" />
            Danger Zone
          </CardTitle>
          <CardDescription>
            Irreversible actions regarding your data.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-base font-bold text-slate-700 dark:text-slate-300">
                Reset Progress
              </Label>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Delete all lesson history, high scores, and stats.
              </p>
            </div>

            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive">Reset Data</Button>
              </AlertDialogTrigger>
              <AlertDialogContent className="dark:bg-slate-900 dark:border-slate-800">
                <AlertDialogHeader>
                  <AlertDialogTitle className="dark:text-white">
                    Are you absolutely sure?
                  </AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete
                    your progress history and reset all your high scores to
                    zero.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel className="dark:text-white dark:hover:bg-slate-800">
                    Cancel
                  </AlertDialogCancel>
                  <AlertDialogAction
                    onClick={resetProgress}
                    className="bg-red-600 hover:bg-red-700 text-white"
                  >
                    Yes, delete everything
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
