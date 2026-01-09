import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Clock,
  Code,
  BookOpen,
  Globe,
  FlaskConical,
  Leaf,
  PenTool,
  CheckCircle2,
} from 'lucide-react';
import { TypingArea } from '@/features/engine/TypingArea';
import { TEST_CONTENT, CATEGORIES } from '@/lib/test-data';

export const TestPage = () => {
  // --- STATE ---
  const [selectedDuration, setSelectedDuration] = useState<number | null>(null);
  const [customMinutes, setCustomMinutes] = useState<string>('');

  const [selectedCategory, setSelectedCategory] =
    useState<string>('Literature');
  const [selectedContentId, setSelectedContentId] = useState<string | null>(
    null
  );
  const [customText, setCustomText] = useState<string>('');

  const [isPlaying, setIsPlaying] = useState(false);

  // --- HELPERS ---
  const handleCustomDurationChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const val = e.target.value;
    setCustomMinutes(val);
    if (val && !isNaN(Number(val)) && Number(val) > 0) {
      setSelectedDuration(Number(val) * 60);
    } else {
      setSelectedDuration(null);
    }
  };

  const startTest = () => {
    // Validate: Needs Duration AND (Content ID OR (Category is Custom AND Text is not empty))
    const isValidStandard =
      selectedContentId !== null && selectedCategory !== 'Custom';
    const isValidCustom =
      selectedCategory === 'Custom' && customText.trim().length > 10;

    if (selectedDuration && (isValidStandard || isValidCustom)) {
      setIsPlaying(true);
    }
  };

  // Get the final text to play
  const getActiveText = () => {
    if (selectedCategory === 'Custom') return customText;
    return TEST_CONTENT.find((c) => c.id === selectedContentId)?.text || '';
  };

  const activeTitle =
    selectedCategory === 'Custom'
      ? 'Custom Text'
      : TEST_CONTENT.find((c) => c.id === selectedContentId)?.title || 'Test';

  // --- RENDER GAME ---
  if (isPlaying && selectedDuration) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Badge
              variant="outline"
              className="text-lg px-4 py-1 dark:text-white"
            >
              {selectedCategory}
            </Badge>
            <Badge variant="secondary" className="text-lg px-4 py-1">
              {Math.floor(selectedDuration / 60)} Min{' '}
              {selectedDuration % 60 > 0 && `${selectedDuration % 60}s`}
            </Badge>
          </div>
          <Button
            variant="ghost"
            onClick={() => setIsPlaying(false)}
            className="dark:text-slate-400"
          >
            Cancel Test
          </Button>
        </div>

        <TypingArea
          text={getActiveText()}
          timeLimit={selectedDuration}
          title={activeTitle}
        />
      </div>
    );
  }

  // --- RENDER SELECTION MENU ---
  return (
    <div className="space-y-8 max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-4">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Typing Test
        </h2>
        <p className="text-slate-500 dark:text-slate-400">
          Customize your challenge. Select time, topic, and text.
        </p>
      </div>

      <div className="grid gap-6">
        {/* 1. DURATION SECTION */}
        <Card className="dark:bg-slate-900 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 dark:text-white">
              <Clock className="h-5 w-5 text-emerald-500" />
              1. Select Duration
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-4">
              {[60, 120, 300, 600].map((seconds) => (
                <Button
                  key={seconds}
                  variant={
                    selectedDuration === seconds && customMinutes === ''
                      ? 'default'
                      : 'outline'
                  }
                  onClick={() => {
                    setSelectedDuration(seconds);
                    setCustomMinutes('');
                  }}
                  className={`w-24 h-12 text-md ${
                    selectedDuration === seconds && customMinutes === ''
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                      : 'dark:text-slate-300 dark:border-slate-700'
                  }`}
                >
                  {seconds / 60}m
                </Button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <Label className="text-sm text-slate-500 whitespace-nowrap">
                Or Custom (min):
              </Label>
              <Input
                type="number"
                value={customMinutes}
                onChange={handleCustomDurationChange}
                className="w-24 h-10 dark:bg-slate-800 dark:border-slate-700"
                placeholder="e.g. 10"
              />
            </div>
          </CardContent>
        </Card>

        {/* 2. CATEGORY & CONTENT SECTION */}
        <Card className="dark:bg-slate-900 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 dark:text-white">
              <BookOpen className="h-5 w-5 text-blue-500" />
              2. Select Content
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2 pb-4 border-b border-slate-100 dark:border-slate-800">
              {[...CATEGORIES, 'Custom'].map((cat) => (
                <Button
                  key={cat}
                  variant={selectedCategory === cat ? 'secondary' : 'ghost'}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setSelectedContentId(null); // Reset content selection on cat change
                  }}
                  className={`
                                gap-2 
                                ${
                                  selectedCategory === cat
                                    ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-semibold'
                                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                                }
                            `}
                >
                  {/* Icons for categories */}
                  {cat === 'Code' && <Code className="h-4 w-4" />}
                  {cat === 'History' && <Globe className="h-4 w-4" />}
                  {cat === 'Science' && <FlaskConical className="h-4 w-4" />}
                  {cat === 'Nature' && <Leaf className="h-4 w-4" />}
                  {cat === 'Literature' && <BookOpen className="h-4 w-4" />}
                  {cat === 'Custom' && <PenTool className="h-4 w-4" />}
                  {cat}
                </Button>
              ))}
            </div>

            {/* Content Selection Area */}
            <div className="min-h-75">
              {selectedCategory === 'Custom' ? (
                <div className="space-y-4 animate-in fade-in">
                  <Label className="dark:text-white">
                    Paste your custom text below:
                  </Label>
                  <textarea
                    value={customText}
                    onChange={(e) => setCustomText(e.target.value)}
                    className="flex min-h-[200px] w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:bg-slate-950 dark:ring-offset-slate-950 dark:placeholder:text-slate-400 dark:text-white"
                    placeholder="Paste any article, code snippet, or paragraph here to practice..."
                  />
                  <p className="text-xs text-slate-500">
                    Tip: Paste at least a paragraph for a good test session.
                  </p>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-4 animate-in fade-in">
                  {TEST_CONTENT.filter(
                    (c) => c.category === selectedCategory
                  ).map((item) => (
                    <div
                      key={item.id}
                      onClick={() => setSelectedContentId(item.id)}
                      className={`
                                            cursor-pointer rounded-xl border-2 p-5 transition-all hover:border-emerald-400 hover:shadow-md
                                            ${
                                              selectedContentId === item.id
                                                ? 'border-emerald-500 bg-emerald-50/50 dark:bg-emerald-900/10 ring-1 ring-emerald-500'
                                                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50'
                                            }
                                        `}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-bold text-slate-900 dark:text-white">
                          {item.title}
                        </h4>
                        {selectedContentId === item.id && (
                          <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                        )}
                      </div>
                      <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Start Button */}
        <div className="flex justify-end pb-8">
          <Button
            size="lg"
            disabled={
              !selectedDuration ||
              (selectedCategory === 'Custom'
                ? customText.length < 10
                : !selectedContentId)
            }
            onClick={startTest}
            className="w-full md:w-auto px-10 py-6 text-xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg disabled:bg-slate-300 dark:disabled:bg-slate-800"
          >
            Start Typing Test
          </Button>
        </div>
      </div>
    </div>
  );
};
