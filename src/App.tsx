import { useState } from 'react';
import { MainLayout, type Page } from './components/layout/MainLayout';
import { ReviewPage } from './features/review/ReviewPage';
import { TestPage } from './features/test/TestPage';
import { StatisticsPage } from './features/stats/StatisticsPage';
import { CoursePage } from './features/course/CoursePage';
import { DashboardPage } from './features/dashboard/DashboardPage';
import { GamesPage } from './features/games/GamesPage';
import { SettingsPage } from './features/settings/SettingsPage'; // Import

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');

  return (
    <MainLayout currentPage={currentPage} onNavigate={setCurrentPage}>
      <div className="space-y-6">
        {currentPage === 'dashboard' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <DashboardPage onNavigate={setCurrentPage} />
          </div>
        )}

        {currentPage === 'course' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <CoursePage />
          </div>
        )}

        {currentPage === 'review' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <ReviewPage />
          </div>
        )}

        {currentPage === 'test' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <TestPage />
          </div>
        )}

        {currentPage === 'stats' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <StatisticsPage />
          </div>
        )}

        {currentPage === 'games' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <GamesPage />
          </div>
        )}

        {/* NEW: SETTINGS PAGE */}
        {currentPage === 'settings' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <SettingsPage />
          </div>
        )}
      </div>
    </MainLayout>
  );
}

export default App;
