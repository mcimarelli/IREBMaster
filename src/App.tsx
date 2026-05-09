import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { AcademyView } from './views/AcademyView';
import { SandboxView } from './views/SandboxView';
import { TrainingView } from './views/TrainingView';
import { ProfileView } from './views/ProfileView';
import { HomeView } from './views/HomeView';
import { Onboarding } from './components/Onboarding';

export default function App() {
  return (
    <Router>
      <Onboarding />
      <Layout>
        <Routes>
          <Route path="/" element={<HomeView />} />
          <Route path="/academy/*" element={<AcademyView />} />
          <Route path="/sandbox" element={<SandboxView />} />
          <Route path="/training" element={<TrainingView />} />
          <Route path="/profile" element={<ProfileView />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </Router>
  );
}
