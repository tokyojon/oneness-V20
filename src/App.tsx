import { Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import AuthView from './pages/AuthView';
import OnboardingView from './pages/OnboardingView';
import Dashboard from './pages/Dashboard';
import Marketplace from './pages/Marketplace';
import CommunityView from './pages/CommunityView';
import Wallet from './pages/Wallet';
import ProfileView from './pages/ProfileView';
import Settings from './pages/Settings';
import OnenessSystem from './pages/OnenessSystem';
import FifthDimension from './pages/FifthDimension';
import FamilyView from './pages/FamilyView';
import TasksView from './pages/TasksView';
import SupabaseTest from './pages/SupabaseTest';

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/auth" element={<AuthView />} />
      <Route path="/onboarding" element={<OnboardingView />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/marketplace" element={<Marketplace />} />
      <Route path="/community" element={<CommunityView />} />
      <Route path="/family" element={<FamilyView />} />
      <Route path="/wallet" element={<Wallet />} />
      <Route path="/tasks" element={<TasksView />} />
      <Route path="/profile" element={<ProfileView />} />
      <Route path="/profile/:id" element={<ProfileView />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/system" element={<OnenessSystem />} />
      <Route path="/5d" element={<FifthDimension />} />
      <Route path="/supabase-test" element={<SupabaseTest />} />
      <Route path="*" element={<LandingPage />} />
    </Routes>
  );
}

export default App;
