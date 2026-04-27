import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserCircle, HeartPulse, ShieldCheck, Activity } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function Login() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [role, setRole] = useState<'Patient' | 'Doctor' | 'Admin'>('Patient');
  
  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (role === 'Patient') navigate('/patient');
    if (role === 'Doctor') navigate('/clinician');
    if (role === 'Admin') navigate('/clinician');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full opacity-40">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-emerald-300/30 blur-[120px] rounded-full"></div>
        <div className="absolute top-[60%] -right-[10%] w-[40%] h-[60%] bg-blue-300/20 blur-[120px] rounded-full"></div>
      </div>

      <div className="bg-white/80 backdrop-blur-xl rounded-[3rem] p-8 md:p-12 shadow-2xl border border-white max-w-lg w-full relative z-10">
        <div className="flex justify-center mb-8">
          <div className="bg-slate-900 text-white p-4 rounded-2xl shadow-lg">
            <Activity className="h-10 w-10 text-emerald-400" />
          </div>
        </div>
        
        <h1 className="text-3xl font-black text-center text-slate-900 mb-2">MedSync Secure Access</h1>
        <p className="text-center text-slate-500 font-medium mb-10">Select your access level to continue securely.</p>

        {/* Role Tabs */}
        <div className="flex bg-slate-100 p-1 rounded-2xl mb-8">
          <button onClick={() => setRole('Patient')} className={`flex-1 flex justify-center items-center gap-2 py-3 rounded-xl font-bold text-sm transition-all ${role === 'Patient' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500'}`}>
            <UserCircle className="h-4 w-4" /> Patient
          </button>
          <button onClick={() => setRole('Doctor')} className={`flex-1 flex justify-center items-center gap-2 py-3 rounded-xl font-bold text-sm transition-all ${role === 'Doctor' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'}`}>
            <HeartPulse className="h-4 w-4" /> Doctor
          </button>
          <button onClick={() => setRole('Admin')} className={`flex-1 flex justify-center items-center gap-2 py-3 rounded-xl font-bold text-sm transition-all ${role === 'Admin' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}>
            <ShieldCheck className="h-4 w-4" /> Admin
          </button>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2 ml-1">Secure ID</label>
            <input 
              type={role === 'Patient' ? "text" : "email"} 
              placeholder={role === 'Patient' ? "Patient ID / Phone" : "Staff Email"}
              required
              className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/20 px-5 py-4 rounded-2xl font-bold text-slate-900 placeholder:text-slate-400 transition-all outline-none" 
            />
          </div>
          <div>
            <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2 ml-1">Password</label>
            <input 
              type="password" 
              placeholder="••••••••"
              required
              className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/20 px-5 py-4 rounded-2xl font-bold text-slate-900 placeholder:text-slate-400 transition-all outline-none" 
            />
          </div>
          
          <button 
            type="submit" 
            className={`w-full text-white font-black uppercase tracking-widest text-sm py-5 rounded-2xl shadow-xl transition-all active:scale-95 ${
              role === 'Patient' ? 'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-600/20' : 
              role === 'Doctor' ? 'bg-blue-600 hover:bg-blue-500 shadow-blue-600/20' : 
              'bg-indigo-600 hover:bg-indigo-500 shadow-indigo-600/20'
            }`}
          >
            Access {role} Portal
          </button>
        </form>
      </div>
    </div>
  );
}
