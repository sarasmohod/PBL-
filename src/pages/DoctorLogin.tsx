import { useState, FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Stethoscope, KeyRound, ChevronLeft } from 'lucide-react';
import { motion } from 'motion/react';

export function DoctorLogin() {
  const navigate = useNavigate();

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    navigate('/clinician');
  };

  return (
    <div className="min-h-screen flex bg-slate-900 overflow-hidden font-sans">
      {/* Left Medical Graphic Panel */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-slate-800 items-center justify-center border-r border-slate-700">
         <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1551076805-e18690c5e53b?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-20 contrast-125 grayscale mix-blend-overlay"></div>
         <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
         <div className="relative z-10 p-16 max-w-lg">
            <div className="h-16 w-16 bg-blue-500 rounded-2xl flex items-center justify-center mb-8 shadow-2xl shadow-blue-500/20">
               <Stethoscope className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-5xl font-black text-white mb-6 leading-tight tracking-tight">MedSync <br/><span className="text-blue-400">Clinician Portal</span></h1>
            <p className="text-blue-100/70 text-lg font-medium leading-relaxed">
              Enterprise-grade secure access to EHR, scheduling, and digital prescription modules. Designed strictly for authorized medical professionals.
            </p>
         </div>
      </div>

      {/* Right Login Panel */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 relative">
        <Link to="/login" className="absolute top-8 left-8 text-slate-400 hover:text-white flex items-center gap-2 font-bold transition-colors">
           <ChevronLeft className="h-4 w-4" /> Patient Login
        </Link>
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="max-w-md w-full bg-slate-800/50 backdrop-blur-md p-10 rounded-3xl border border-slate-700 shadow-2xl"
        >
          <div className="mb-8">
            <h2 className="text-3xl font-extrabold text-white tracking-tight">Staff Sign In</h2>
            <p className="mt-2 text-slate-400 font-medium">Use your hospital-issued credentials.</p>
          </div>

          <form className="space-y-6" onSubmit={handleLogin}>
            <div>
              <label className="block text-xs font-black tracking-wider text-slate-400 uppercase mb-2">Staff ID / Email</label>
              <input
                type="email"
                required
                className="appearance-none block w-full px-5 py-4 border border-slate-600 bg-slate-900/50 placeholder-slate-500 text-white font-medium rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="dr.smith@hospital.org"
                defaultValue="dr.smith@medsync.local"
              />
            </div>
            <div>
              <label className="block text-xs font-black tracking-wider text-slate-400 uppercase mb-2">Secure Password</label>
              <input
                type="password"
                required
                className="appearance-none block w-full px-5 py-4 border border-slate-600 bg-slate-900/50 placeholder-slate-500 text-white font-medium rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="••••••••"
                defaultValue="password123"
              />
            </div>

            <div className="flex items-center justify-between">
               <div className="flex items-center gap-2">
                 <input type="checkbox" className="h-4 w-4 rounded border-slate-600 bg-slate-900" />
                 <label className="text-sm font-semibold text-slate-300">Remember device</label>
               </div>
               <a href="#" className="font-bold text-sm text-blue-400 hover:text-blue-300">IT Support</a>
            </div>

            <button
              type="submit"
              className="w-full flex justify-center items-center gap-3 py-4 text-sm font-bold rounded-2xl text-white bg-blue-600 hover:bg-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/30 transition-all shadow-xl shadow-blue-500/20"
            >
              <KeyRound className="h-5 w-5" />
              Authenticate
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
