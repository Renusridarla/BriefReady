import { useCallback, useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LandingPage from './components/LandingPage';
import AnalysisDashboard from './components/AnalysisDashboard';
import LoginPage from './components/LoginPage';
import Toast from './components/Toast';
import { fetchApiHealth } from './services/api';
import { clearActiveSession, getActiveSession } from './utils/auth';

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
  const [currentView, setCurrentView] = useState('landing'); // 'landing' | 'login' | 'dashboard'
  const [apiStatus, setApiStatus] = useState(null);
  const [pendingPreset, setPendingPreset] = useState(null);
  const [theme, setTheme] = useState(getInitialTheme);
  const [currentUser, setCurrentUser] = useState(getActiveSession);
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  const showToast = useCallback((message, tone = 'success') => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToast({ message, tone });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 2800);
  }, []);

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
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      showToast(`Switched to ${next === 'dark' ? 'Dark' : 'Light'} Mode`, 'info');
      return next;
    });
  };

  const navigateTo = (view) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGetStarted = () => {
    if (!currentUser) {
      navigateTo('login');
      return;
    }
    navigateTo('dashboard');
  };

  const handleTryPreset = (presetText) => {
    setPendingPreset(presetText);
    navigateTo('dashboard');
  };

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    showToast(`Signed in as ${user.name}`);
    navigateTo('dashboard');
  };

  const handleLogout = () => {
    clearActiveSession();
    setCurrentUser(null);
    setPendingPreset(null);
    showToast('Signed out cleanly', 'info');
    navigateTo('login');
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-800 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-200">
      <Navbar
        currentView={currentView}
        onNavigate={navigateTo}
        apiStatus={apiStatus}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        currentUser={currentUser}
        onOpenLogin={() => navigateTo('login')}
        onLogout={handleLogout}
      />

      <main className="flex-1">
        {currentView === 'landing' && (
          <LandingPage
            onGetStarted={handleGetStarted}
            onTryPreset={handleTryPreset}
          />
        )}

        {currentView === 'login' && (
          <LoginPage
            onLoginSuccess={handleLoginSuccess}
            onBackToOverview={() => navigateTo('landing')}
          />
        )}

        {currentView === 'dashboard' && (
          <AnalysisDashboard
            apiStatus={apiStatus}
            pendingPreset={pendingPreset}
            onConsumePreset={() => setPendingPreset(null)}
            currentUser={currentUser}
            onOpenLogin={() => navigateTo('login')}
            onNotify={showToast}
          />
        )}
      </main>

      <Footer onNavigate={navigateTo} />
      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
