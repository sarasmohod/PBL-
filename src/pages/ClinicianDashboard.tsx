import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, AlertTriangle, MapPin, Activity, User, FileText, Check, Clock, XCircle, PenTool, ArrowRight, ShieldAlert, HeartPulse, LogOut, Settings, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { APPOINTMENTS, LAB_REPORTS, ICU_PATIENTS } from '../lib/mockData';

export function ClinicianDashboard() {
  const navigate = useNavigate();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [emergencyMode, setEmergencyMode] = useState(false);
  const [activeTab, setActiveTab] = useState<'appointments' | 'icu' | 'ehr' | 'prescribe'>('appointments');
  const [appointments, setAppointments] = useState(APPOINTMENTS);
  const [rxSuccess, setRxSuccess] = useState(false);

  const handleApprove = (id: string) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status: 'Approved' } : a));
  };

  const handleReschedule = (id: string) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status: 'Rescheduled' } : a));
    alert('Rescheduling workflow triggered.');
  };

  const handleDispatchRx = (e: FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    form.reset();
    setRxSuccess(true);
    setTimeout(() => setRxSuccess(false), 3000);
  };

  return (
    <div className={cn("min-h-screen transition-all duration-700 pb-20 font-sans", emergencyMode ? "bg-red-50" : "bg-slate-50")}>
      
      {/* Clinician Top Nav */}
      <div className={cn("sticky top-0 z-40 border-b shadow-md transition-all duration-700", emergencyMode ? "bg-red-700 border-red-900" : "bg-slate-900 border-slate-900")}>
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4 text-white">
             <div className="h-10 w-10 bg-white/10 rounded-xl flex items-center justify-center">
               <Activity className="h-6 w-6 text-blue-400" />
             </div>
             <div>
               <h1 className="font-black text-xl leading-none tracking-wide text-white">Dr. Sarah Smith</h1>
               <span className="text-xs text-slate-400 font-bold tracking-widest uppercase">Cardiology Head &bull; Active Shift</span>
             </div>
          </div>

          <div className="flex flex-col md:flex-row items-end md:items-center gap-4">
            <button
              onClick={() => setEmergencyMode(!emergencyMode)}
              className={cn("flex items-center gap-2 px-6 py-3 rounded-full font-black tracking-widest text-xs uppercase transition-all shadow-xl shadow-red-900/40",
                emergencyMode 
                  ? "bg-white text-red-700 animate-pulse border-2 border-transparent" 
                  : "bg-red-600 text-white hover:bg-red-500 border border-red-500/50"
              )}
            >
              <AlertTriangle className="h-5 w-5" />
              {emergencyMode ? "Deactivate E-Mode" : "Emergency Override"}
            </button>
            <div className="relative">
              <button 
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-2 text-white hover:bg-slate-800 p-2 rounded-full transition-colors"
                title="Profile & Settings"
              >
                <div className="h-10 w-10 bg-slate-800 rounded-full flex items-center justify-center border border-slate-700">
                  <User className="h-5 w-5 text-slate-300" />
                </div>
                <ChevronDown className="h-4 w-4 hidden md:block text-slate-400" />
              </button>
              <AnimatePresence>
                {showProfileMenu && (
                  <motion.div initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} exit={{opacity:0, y:10}} className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-2xl border border-slate-100 overflow-hidden z-50 text-slate-800">
                    <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-50 font-bold text-sm border-b border-slate-100 transition-colors">
                      <Settings className="h-4 w-4 text-slate-500" /> User Settings
                    </button>
                    <button onClick={() => navigate('/doctor-login')} className="w-full flex items-center gap-3 px-4 py-3 hover:bg-red-50 text-red-600 font-bold text-sm transition-colors">
                      <LogOut className="h-4 w-4" /> Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mt-8 flex flex-col xl:flex-row gap-8">
        
        {/* Sidebar Nav */}
        <div className="w-full xl:w-72 flex-shrink-0">
           <div className="bg-white rounded-[2rem] p-4 shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col gap-2">
              <button onClick={() => setActiveTab('appointments')} className={cn("text-left px-5 py-4 rounded-2xl font-black tracking-wide flex items-center gap-4 transition-all", activeTab === 'appointments' ? "bg-slate-900 text-white shadow-md shadow-slate-900/20" : "text-slate-500 hover:bg-slate-50 hover:text-slate-900")}>
                <Clock className="h-6 w-6" /> OPD Queue
              </button>
              <button onClick={() => setActiveTab('icu')} className={cn("text-left px-5 py-4 rounded-2xl font-black tracking-wide flex items-center gap-4 transition-all", activeTab === 'icu' ? "bg-slate-900 text-white shadow-md shadow-slate-900/20" : "text-slate-500 hover:bg-slate-50 hover:text-slate-900")}>
                <HeartPulse className="h-6 w-6 text-red-500" /> Critical ICU Monitor
              </button>
              <button onClick={() => setActiveTab('ehr')} className={cn("text-left px-5 py-4 rounded-2xl font-black tracking-wide flex items-center gap-4 transition-all", activeTab === 'ehr' ? "bg-slate-900 text-white shadow-md shadow-slate-900/20" : "text-slate-500 hover:bg-slate-50 hover:text-slate-900")}>
                <FileText className="h-6 w-6" /> Patient EHR
              </button>
              <button onClick={() => setActiveTab('prescribe')} className={cn("text-left px-5 py-4 rounded-2xl font-black tracking-wide flex items-center gap-4 transition-all", activeTab === 'prescribe' ? "bg-slate-900 text-white shadow-md shadow-slate-900/20" : "text-slate-500 hover:bg-slate-50 hover:text-slate-900")}>
                <PenTool className="h-6 w-6 text-blue-500" /> Digital Prescription
              </button>
           </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1">
          
          <AnimatePresence>
            {emergencyMode && (
              <motion.div initial={{ opacity: 0, y: -20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} className="mb-8">
                <div className="bg-gradient-to-r from-red-600 to-red-800 p-8 rounded-[2.5rem] flex flex-col md:flex-row gap-6 items-start md:items-center shadow-2xl shadow-red-900/30 overflow-hidden relative">
                  <div className="absolute -right-10 -top-10 opacity-10 pointer-events-none">
                     <AlertTriangle className="w-56 h-56 text-white" />
                  </div>
                  <div className="bg-white/20 backdrop-blur-md rounded-3xl p-6 flex-shrink-0 relative z-10 border border-white/20">
                    <MapPin className="h-10 w-10 text-white drop-shadow-md" />
                  </div>
                  <div className="relative z-10">
                    <h3 className="text-3xl font-black text-white mb-2 uppercase tracking-wide">Route 9 Alert: Inbound Trauma</h3>
                    <p className="text-red-100 font-bold text-lg">Patient arriving via EMS. ETA: 4 minutes. Prepare OR-3.</p>
                    <div className="mt-4 flex flex-wrap gap-3 text-xs font-black uppercase tracking-widest text-red-900">
                      <span className="bg-white px-5 py-2 rounded-full shadow-md">Trauma Team Standby</span>
                      <span className="bg-white px-5 py-2 rounded-full shadow-md">Vitals Syncing Active</span>
                      <span className="bg-yellow-400 px-5 py-2 rounded-full shadow-md">Blood Bank Alerted</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {activeTab === 'appointments' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
               <h2 className="text-4xl font-black text-slate-900 mb-8">OPD Queue</h2>
               <div className="space-y-4">
                 {appointments.map((a, i) => (
                    <motion.div whileHover={{ scale: 1.01 }} key={a.id} className="bg-white p-6 md:p-8 rounded-[2rem] border border-slate-200 shadow-sm flex flex-col md:flex-row justify-between items-center gap-6 group hover:border-blue-300 hover:shadow-xl transition-all">
                       <div className="flex items-center gap-6 w-full md:w-auto">
                          <div className={cn("h-16 w-16 md:h-20 md:w-20 rounded-2xl flex flex-shrink-0 items-center justify-center border-4 shadow-inner", a.status === 'Approved' ? 'bg-emerald-50 border-emerald-100 text-emerald-600' : 'bg-slate-50 border-slate-100 text-slate-400')}>
                             <User className="h-8 w-8" />
                          </div>
                          <div>
                            <h4 className="text-2xl font-black text-slate-900 mb-2">{a.patient}</h4>
                            <div className="text-sm font-bold tracking-wide uppercase text-slate-500 flex flex-wrap gap-4">
                              <span><Clock className="inline h-4 w-4 mr-1 text-slate-400 pb-0.5" />{a.time}</span>
                              <span className="truncate max-w-[200px]"><FileText className="inline h-4 w-4 mr-1 text-slate-400 pb-0.5" />{a.type}</span>
                            </div>
                          </div>
                       </div>
                       
                       <div className="flex gap-3 w-full md:w-auto">
                         {a.status === 'Pending' ? (
                           <>
                             <button onClick={() => handleApprove(a.id)} className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-slate-900 text-white font-black uppercase tracking-wider px-6 py-4 rounded-xl hover:bg-emerald-600 transition-all shadow-lg shadow-slate-900/20 active:scale-95">
                               <Check className="h-5 w-5" /> Approve
                             </button>
                             <button onClick={() => handleReschedule(a.id)} className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-white text-slate-700 font-bold px-6 py-4 rounded-xl border-2 border-slate-200 hover:bg-slate-50 transition-all active:scale-95">
                               <XCircle className="h-5 w-5 text-slate-400" /> Reschedule
                             </button>
                           </>
                         ) : (
                           <span className={cn("px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-sm border-2 flex items-center gap-2 shadow-sm", a.status === 'Approved' ? "text-emerald-700 border-emerald-200 bg-emerald-50" : "text-amber-700 border-amber-200 bg-amber-50")}>
                             {a.status === 'Approved' ? <Check className="h-5 w-5" /> : <Clock className="h-5 w-5" />} {a.status}
                           </span>
                         )}
                       </div>
                    </motion.div>
                 ))}
               </div>
            </motion.div>
          )}

          {activeTab === 'icu' && (
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
               <div className="flex items-center justify-between mb-8">
                 <h2 className="text-4xl font-black text-slate-900">Critical ICU Monitor</h2>
                 <span className="bg-red-100 text-red-700 px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest flex items-center gap-2 animate-pulse">
                   <ShieldAlert className="h-4 w-4" /> Live Sync Active
                 </span>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-8">
                 {ICU_PATIENTS.map(patient => (
                    <motion.div whileHover={{ y:-5 }} key={patient.id} className={cn("bg-white p-6 rounded-[2rem] border-2 shadow-xl relative overflow-hidden", patient.status === 'Critical' ? "border-red-500 shadow-red-500/10" : patient.status === 'Unstable' ? "border-amber-400" : "border-emerald-400")}>
                       <div className="flex justify-between items-start mb-6">
                         <div>
                           <h3 className="text-2xl font-black text-slate-900 mb-1">{patient.name}</h3>
                           <p className="text-xs font-black uppercase tracking-widest text-slate-500">Bed: {patient.id} &bull; {patient.condition}</p>
                         </div>
                         <div className={cn("px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest", patient.status === 'Critical' ? "text-red-700 bg-red-100" : patient.status === 'Unstable' ? "text-amber-700 bg-amber-100" : "text-emerald-700 bg-emerald-100")}>
                           {patient.status}
                         </div>
                       </div>
                       
                       <div className="grid grid-cols-3 gap-3 bg-slate-900 p-4 rounded-2xl text-white">
                         <div className="text-center border-r border-slate-700">
                           <span className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">HR<HeartPulse className="inline h-3 w-3 ml-1 text-red-400" /></span>
                           <span className="text-2xl font-black">{patient.hr}</span>
                         </div>
                         <div className="text-center border-r border-slate-700">
                           <span className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">BP (mmHg)</span>
                           <span className="text-2xl font-black">{patient.bp}</span>
                         </div>
                         <div className="text-center">
                           <span className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">SpO2</span>
                           <span className={cn("text-2xl font-black", patient.spO2 < '90%' ? "text-red-400" : "text-emerald-400")}>{patient.spO2}</span>
                         </div>
                       </div>
                    </motion.div>
                 ))}
               </div>
             </motion.div>
          )}

          {activeTab === 'ehr' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
               <h2 className="text-4xl font-black text-slate-900 mb-8">Patient Records Vault</h2>
               <div className="relative mb-8 max-w-3xl">
                 <Search className="absolute left-6 top-1/2 -translate-y-1/2 h-6 w-6 text-slate-400" />
                 <input type="text" placeholder="Search by Patient ID or Name for Labs (Fast Indexed)" className="w-full pl-16 pr-6 py-5 rounded-[2rem] border-2 border-slate-200 shadow-sm focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 font-bold text-lg text-slate-800 transition-all" />
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 {LAB_REPORTS.map((lr, idx) => (
                   <div key={idx} className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm hover:shadow-lg transition-all group cursor-pointer">
                      <div className="flex items-start gap-5 mb-6">
                        <div className="bg-blue-100 text-blue-600 p-4 rounded-2xl group-hover:bg-blue-600 group-hover:text-white transition-colors">
                           <Activity className="h-8 w-8" />
                        </div>
                        <div>
                           <h4 className="font-black text-slate-900 text-xl leading-tight mb-2">{lr.title}</h4>
                           <span className="text-xs font-black uppercase tracking-widest text-slate-500">{lr.date} &bull; Santosh Kumar</span>
                        </div>
                      </div>
                      <div className="bg-slate-50 border border-slate-100 p-6 rounded-2xl">
                         <p className="font-mono text-sm font-semibold text-slate-700 whitespace-pre-line leading-relaxed">{lr.detail}</p>
                      </div>
                   </div>
                 ))}
               </div>
            </motion.div>
          )}

          {activeTab === 'prescribe' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white p-10 md:p-12 rounded-[3rem] border border-slate-200 shadow-2xl shadow-slate-200/50">
               <h2 className="text-4xl font-black text-slate-900 mb-2 flex items-center gap-4">
                 <PenTool className="h-10 w-10 text-blue-500" /> Digital Prescription
               </h2>
               <p className="text-slate-500 font-bold mb-10 text-lg">Secure digital signing. Record will be stored in vault instantly.</p>
               
               {rxSuccess && (
                 <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-emerald-100 border border-emerald-200 text-emerald-800 p-4 rounded-2xl mb-8 flex items-center gap-3 font-bold">
                   <Check className="h-6 w-6 text-emerald-600" /> prescription digitally signed and dispatched to patient vault.
                 </motion.div>
               )}

               <form className="space-y-8 max-w-4xl" onSubmit={handleDispatchRx}>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <label className="block text-xs font-black tracking-widest text-slate-400 uppercase mb-3">Patient Name</label>
                      <input type="text" placeholder="Enter patient name" required className="w-full bg-slate-50 border-2 border-slate-200 rounded-2xl px-6 py-4 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 font-bold text-lg text-slate-900" />
                    </div>
                    <div>
                      <label className="block text-xs font-black tracking-widest text-slate-400 uppercase mb-3">Patient Details (Age, Gender, ID)</label>
                      <input type="text" placeholder="e.g. 45/M or ID: 9021" className="w-full bg-slate-50 border-2 border-slate-200 rounded-2xl px-6 py-4 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 font-bold text-lg text-slate-900" />
                    </div>
                 </div>
                 
                 <div>
                    <label className="block text-xs font-black tracking-widest text-slate-400 uppercase mb-3">Condition / Disease</label>
                    <input type="text" placeholder="Type diagnosed condition" required className="w-full bg-slate-50 border-2 border-slate-200 rounded-2xl px-6 py-4 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 font-bold text-lg text-slate-900" />
                 </div>

                 <div>
                   <label className="block text-xs font-black tracking-widest text-slate-400 uppercase mb-3">Medications & Dosage</label>
                   <textarea required rows={5} className="w-full bg-slate-50 border-2 border-slate-200 rounded-2xl px-6 py-5 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 font-mono text-base font-semibold text-slate-800 placeholder-slate-400" placeholder="e.g. 1. Lisinopril 10mg - 1x per day"></textarea>
                 </div>
                 
                 <button type="submit" disabled={rxSuccess} className="bg-blue-600 disabled:opacity-50 text-white font-black uppercase tracking-wider text-lg px-10 py-5 rounded-2xl hover:bg-blue-700 transition-colors shadow-xl shadow-blue-600/30 active:scale-95 flex items-center justify-center w-full md:w-auto gap-3">
                    Sign & Dispatch e-Rx <ArrowRight className="h-6 w-6" />
                 </button>
               </form>
            </motion.div>
          )}

        </div>
      </div>
    </div>
  );
}
