import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LandingPage from './components/LandingPage';
import AnalysisDashboard from './components/AnalysisDashboard';
import { fetchApiHealth } from './services/api';

function getInitialTheme() {
  try {
    const saved = localStorage.getItem('briefready_theme');
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore storage errors
  }
  return 'light';
}

export default function App() {
  const [currentView, setCurrentView] = useState('landing');
  const [apiStatus, setApiStatus] = useState(null);
  const [pendingPreset, setPendingPreset] = useState(null);
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem('briefready_theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    fetchApiHealth()
      .then((status) => setApiStatus(status))
      .catch(() =>
        setApiStatus({ status: 'offline', mode: 'demo', geminiConfigured: false })
      );
  }, []);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleGetStarted = () => {
    setCurrentView('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTryPreset = (presetText) => {
    setPendingPreset(presetText);
    setCurrentView('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-800 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-200">
      <Navbar
        currentView={currentView}
        onNavigate={(view) => {
          setCurrentView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        apiStatus={apiStatus}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      <main className="flex-1">
        {currentView === 'landing' ? (
          <LandingPage
            onGetStarted={handleGetStarted}
            onTryPreset={handleTryPreset}
          />
        ) : (
          <AnalysisDashboard
            apiStatus={apiStatus}
            pendingPreset={pendingPreset}
            onConsumePreset={() => setPendingPreset(null)}
          />
        )}
      </main>

      <Footer
        onNavigate={(view) => {
          setCurrentView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    </div>
  );
}
