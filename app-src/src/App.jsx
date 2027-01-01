import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Auth from './components/Auth';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import Cellulite from './components/Modules/programs/Cellulite';
import Guide from './components/Modules/programs/Guide';
import Accelerator from './components/Modules/accelerator/Accelerator';
import HormonalShot from './components/Modules/HormonalShot';
import SkinCare from './components/Modules/SkinCare';
import ProgressTracker from './components/Modules/ProgressTracker';
import ExtendedProtocol from './components/Modules/ExtendedProtocol';
import YearEndBonus from './components/Modules/YearEndBonus';
import ShoppingList from './components/Extras/ShoppingList';
import BonusRecipes from './components/Extras/BonusRecipes';
import SleepGuide from './components/Extras/SleepGuide';
import Journal from './components/Extras/Journal';
import DiagnosticQuiz from './components/Extras/DiagnosticQuiz';
import WeeklyChallenge from './components/Extras/WeeklyChallenge';
import PhotoJournal from './components/Extras/PhotoJournal';
import MealPlanner from './components/Extras/MealPlanner';
import UpdatePage from './components/Extras/UpdatePage';
import FeaturesList from './components/FeaturesList';
import BottomNav from './components/Layout/BottomNav';
import ChatBot from './components/ChatBot';
import { getProfile } from './utils/storage';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [hasProfile, setHasProfile] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const email = localStorage.getItem('alkalean_email');
    if (email) {
      setIsAuthenticated(true);
      const profile = getProfile();
      if (profile && profile.age) {
        setHasProfile(true);
      }
    }
    setLoading(false);
  }, []);

  if (loading) return null;

  return (
    <Router basename="/app">
      <ScrollToTop />
      <div className="min-h-screen bg-[#F9F7FC] flex flex-col max-w-md mx-auto shadow-xl relative pt-[env(safe-area-inset-top)]">
        <div aria-hidden="true" className="fixed top-0 inset-x-0 h-[env(safe-area-inset-top)] bg-[#F9F7FC] z-40" />
        <div className="flex-1 overflow-x-clip pb-[calc(5rem+env(safe-area-inset-bottom))]">
          <Routes>
            {!isAuthenticated ? (
              <Route path="*" element={<Auth onLogin={() => setIsAuthenticated(true)} />} />
            ) : !hasProfile ? (
              <Route path="*" element={<Onboarding onComplete={() => setHasProfile(true)} />} />
            ) : (
              <>
                <Route path="/" element={<Dashboard />} />
                <Route path="/gut" element={<Accelerator />} />
                <Route path="/cellulite" element={<Cellulite />} />
                <Route path="/guide/:id" element={<Guide />} />
                <Route path="/hormones" element={<HormonalShot />} />
                <Route path="/skin" element={<SkinCare />} />
                <Route path="/progress" element={<ProgressTracker />} />
                <Route path="/extended" element={<ExtendedProtocol />} />
                <Route path="/yearend" element={<YearEndBonus />} />
                <Route path="/shopping" element={<ShoppingList />} />
                <Route path="/recipes" element={<BonusRecipes />} />
                <Route path="/sleep" element={<SleepGuide />} />
                <Route path="/journal" element={<Journal />} />
                <Route path="/diagnostic" element={<DiagnosticQuiz />} />
                <Route path="/challenge" element={<WeeklyChallenge />} />
                <Route path="/photos" element={<PhotoJournal />} />
                <Route path="/meals" element={<MealPlanner />} />
                <Route path="/features" element={<FeaturesList />} />
                <Route path="/update/:slug" element={<UpdatePage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </>
            )}
          </Routes>
        </div>
        {isAuthenticated && hasProfile && <BottomNav />}
        {isAuthenticated && hasProfile && <ChatBot />}
      </div>
    </Router>
  );
};

export default App;
