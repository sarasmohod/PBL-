import { Link } from 'react-router-dom';
import { UserCircle, Search, Menu, Phone, ChevronDown, Globe, X, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { cn } from '../lib/utils';
import { HOSPITALS_NETWORK, SPECIALTIES } from '../lib/mockData';
import { useLanguage } from '../context/LanguageContext';

export function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [showFindHospitalMenu, setShowFindHospitalMenu] = useState(false);
  const [showMedicalServicesMenu, setShowMedicalServicesMenu] = useState(false);
  const [showDiscoverMenu, setShowDiscoverMenu] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-[#faf9f6] border-b border-slate-200 shadow-sm relative font-sans">
      {/* Top utility bar */}
      <div className="hidden lg:flex justify-end items-center bg-slate-900 text-slate-300 text-xs py-1.5 px-8 gap-6 border-b border-slate-800">
        <Link to="/doctor-login" className="hover:text-blue-400 font-bold transition-colors">Clinician Access</Link>
        <span className="w-px h-3 bg-slate-700"></span>
        <a href="#" className="hover:text-white transition-colors">Corporate</a>
        <a href="#" className="hover:text-white transition-colors">Investors</a>
        <a href="#" className="hover:text-white transition-colors">Careers</a>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo updated to be unique */}
          <Link to="/" className="flex items-center gap-2 group">
            <motion.div 
              whileHover={{ rotate: 180 }}
              transition={{ type: "spring", stiffness: 200, damping: 10 }}
              className="bg-emerald-600 p-2 rounded-xl shadow-md shadow-emerald-600/30 text-white"
            >
              <Activity className="h-7 w-7" />
            </motion.div>
            <span className="font-black text-2xl tracking-tighter text-slate-900 uppercase">
              Med<span className="text-emerald-600">Sync</span>
            </span>
          </Link>

          {/* Center Links (Apollo Style) */}
          <div className="hidden lg:flex flex-1 items-center justify-center space-x-6 text-[13px] font-black text-slate-800 tracking-wider flex-nowrap whitespace-nowrap">
            <button 
              onMouseEnter={() => setShowDiscoverMenu(true)}
              onMouseLeave={() => setShowDiscoverMenu(false)}
              className="hover:text-emerald-600 transition-colors flex items-center gap-1 group py-8 uppercase"
            >
              {t.discover} <ChevronDown className="h-4 w-4 text-slate-400 group-hover:text-emerald-600" />
            </button>
            <button 
              onMouseEnter={() => setShowFindHospitalMenu(true)}
              onMouseLeave={() => setShowFindHospitalMenu(false)}
              className="hover:text-emerald-600 transition-colors flex items-center gap-1 group py-8 uppercase" 
            >
              {t.findHospital} <ChevronDown className="h-4 w-4 text-slate-400 group-hover:text-emerald-600" />
            </button>
            <button 
              onMouseEnter={() => setShowMedicalServicesMenu(true)}
              onMouseLeave={() => setShowMedicalServicesMenu(false)}
              className="hover:text-emerald-600 transition-colors flex items-center gap-1 group py-8 uppercase"
            >
              {t.medicalServices} <ChevronDown className="h-4 w-4 text-slate-400 group-hover:text-emerald-600" />
            </button>
            <Link 
              to="/health-library"
              className="hover:text-emerald-600 transition-colors flex items-center gap-1 group py-8 uppercase"
            >
              {t.healthLibrary}
            </Link>
          </div>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            
            <Link to="/login" className="flex flex-col items-end group">
              <div className="flex items-center gap-2">
                <div className="h-10 w-10 bg-red-100 flex items-center justify-center rounded-full group-hover:bg-red-200 transition-colors">
                  <Phone className="h-5 w-5 text-red-600 animate-pulse" />
                </div>
                <div className="text-right leading-none">
                  <span className="block text-[10px] font-black text-slate-500 uppercase">{t.emergency}</span>
                  <span className="block text-lg font-black text-slate-900">1066</span>
                </div>
              </div>
            </Link>

            {/* Language Selector */}
            <div className="relative" onMouseEnter={() => setShowLangMenu(true)} onMouseLeave={() => setShowLangMenu(false)}>
              <button className="flex items-center gap-1.5 px-3 py-2 border-2 border-slate-200 rounded-full text-sm font-black text-slate-700 hover:bg-slate-100 transition-colors">
                <Globe className="h-4 w-4 text-slate-500" /> {lang} <ChevronDown className="h-3 w-3" />
              </button>
              <AnimatePresence>
                {showLangMenu && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-32 bg-white rounded-2xl shadow-2xl border border-slate-100 py-2 z-50"
                  >
                    {[
                      { code: 'EN', label: 'English' },
                      { code: 'HI', label: 'Hindi' },
                      { code: 'TA', label: 'Tamil' },
                      { code: 'TE', label: 'Telugu' }
                    ].map(l => (
                      <button 
                        key={l.code} 
                        onClick={() => { setLang(l.code as any); setShowLangMenu(false); }}
                        className="w-full text-left px-5 py-2 hover:bg-emerald-50 text-sm text-slate-700 font-bold hover:text-emerald-700 transition"
                      >
                        {l.code} - {l.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link 
              to="/login"
              className="px-6 py-3 text-sm font-black text-slate-900 bg-amber-400 rounded-full hover:bg-amber-500 hover:-translate-y-0.5 transition-all shadow-md hover:shadow-lg flex items-center gap-2 uppercase tracking-wide"
            >
              <UserCircle className="h-5 w-5" />
              {t.patientLogin}
            </Link>
          </div>
        </div>
      </div>

      {/* Mega Menus overlay bounds */}

      <AnimatePresence>
        {showFindHospitalMenu && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            onMouseEnter={() => setShowFindHospitalMenu(true)}
            onMouseLeave={() => setShowFindHospitalMenu(false)}
            className="absolute left-0 right-0 top-[100%] bg-[#faf9f6] border-b border-slate-200 shadow-2xl overflow-hidden z-40"
          >
             <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-2 md:grid-cols-6 gap-x-8 gap-y-10">
               {HOSPITALS_NETWORK.map((network, gc) => (
                 <div key={gc}>
                   <h4 className="font-black text-slate-900 mb-4 tracking-wide border-b border-slate-200 pb-2">{network.cities[0]}</h4>
                   <ul className="space-y-2">
                     {network.clinics.map(clinic => (
                       <li key={clinic}>
                         <a href="#" className="text-sm text-slate-600 font-semibold hover:text-emerald-600 transition-colors">
                           {clinic}
                         </a>
                       </li>
                     ))}
                   </ul>
                 </div>
               ))}
               <button onClick={() => setShowFindHospitalMenu(false)} className="absolute top-6 right-8 p-2 rounded-full hover:bg-slate-200 text-slate-500 transition-colors">
                  <X className="h-5 w-5" />
               </button>
             </div>
          </motion.div>
        )}

        {showMedicalServicesMenu && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            onMouseEnter={() => setShowMedicalServicesMenu(true)}
            onMouseLeave={() => setShowMedicalServicesMenu(false)}
            className="absolute left-0 right-0 top-[100%] bg-[#faf9f6] border-b border-slate-200 shadow-2xl overflow-hidden z-40"
          >
             <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
                  <div className="col-span-3 grid grid-cols-3 xl:grid-cols-4 gap-6">
                     {SPECIALTIES.map(srv => (
                       <Link to={`/directory?spec=${srv}`} onClick={() => setShowMedicalServicesMenu(false)} key={srv} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 hover:border-emerald-200 transition-colors cursor-pointer group flex items-center justify-between">
                         <h4 className="font-bold text-sm text-slate-900 group-hover:text-emerald-700 transition-colors">{srv}</h4>
                       </Link>
                     ))}
                  </div>
                  <div className="bg-emerald-50 rounded-2xl p-8 border border-emerald-100 flex flex-col justify-center">
                     <h3 className="text-2xl font-black text-emerald-900 mb-4">Find Experienced Doctors</h3>
                     <p className="text-emerald-800 font-medium mb-6">Our network features internationally trained and certified specialists across India.</p>
                     <Link to="/directory" onClick={() => setShowMedicalServicesMenu(false)} className="bg-emerald-600 text-center text-white font-bold px-6 py-3 rounded-xl shadow-md hover:bg-emerald-700 w-full transition-colors">Search Specialists</Link>
                  </div>
                </div>
                <button onClick={() => setShowMedicalServicesMenu(false)} className="absolute top-6 right-8 p-2 rounded-full hover:bg-slate-200 text-slate-500 transition-colors">
                  <X className="h-5 w-5" />
               </button>
             </div>
          </motion.div>
        )}

        {showDiscoverMenu && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            onMouseEnter={() => setShowDiscoverMenu(true)}
            onMouseLeave={() => setShowDiscoverMenu(false)}
            className="absolute left-0 right-0 top-[100%] bg-[#faf9f6] border-b border-slate-200 shadow-2xl overflow-hidden z-40"
          >
             <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                   <div>
                     <h3 className="text-3xl font-black text-slate-900 mb-4">Our Mission</h3>
                     <p className="text-slate-600 font-medium leading-relaxed mb-6">
                        MedSync was created to eliminate the friction in modern healthcare. By adopting a unified microservices architecture, we've successfully addressed the fragmentation issues that plague legacy clinical systems. Our goal is 99.99% clinical uptime, zero redundant data entry for patients, and empowering doctors with intelligent, fast EHR indexing.
                     </p>
                   </div>
                   <div className="grid grid-cols-2 gap-4">
                     <a href="#" className="bg-white p-5 rounded-2xl border border-slate-100 hover:shadow-lg transition-all font-bold text-slate-800">Company Overview</a>
                     <a href="#" className="bg-white p-5 rounded-2xl border border-slate-100 hover:shadow-lg transition-all font-bold text-slate-800">Leadership Team</a>
                     <a href="#" className="bg-white p-5 rounded-2xl border border-slate-100 hover:shadow-lg transition-all font-bold text-slate-800">Technology Architecture</a>
                     <a href="#" className="bg-white p-5 rounded-2xl border border-slate-100 hover:shadow-lg transition-all font-bold text-slate-800">Awards & Recognition</a>
                   </div>
                </div>
                <button onClick={() => setShowDiscoverMenu(false)} className="absolute top-6 right-8 p-2 rounded-full hover:bg-slate-200 text-slate-500 transition-colors">
                  <X className="h-5 w-5" />
               </button>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
