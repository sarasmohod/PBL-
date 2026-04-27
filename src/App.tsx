import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Chatbot } from './components/Chatbot';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { DoctorLogin } from './pages/DoctorLogin';
import { ClinicianDashboard } from './pages/ClinicianDashboard';
import { PatientPortal } from './pages/PatientPortal';
import { HealthLibrary } from './pages/HealthLibrary';
import { Directory } from './pages/Directory';
import { LanguageProvider } from './context/LanguageContext';

export default function App() {
  return (
    <LanguageProvider>
      <Router>
        <div className="min-h-screen bg-[#faf9f6] font-sans text-slate-900 selection:bg-emerald-100 selection:text-emerald-900">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/doctor-login" element={<DoctorLogin />} />
              <Route path="/clinician" element={<ClinicianDashboard />} />
              <Route path="/patient" element={<PatientPortal />} />
              <Route path="/health-library" element={<HealthLibrary />} />
              <Route path="/directory" element={<Directory />} />
            </Routes>
          </main>
          <Chatbot />
        </div>
      </Router>
    </LanguageProvider>
  );
}
