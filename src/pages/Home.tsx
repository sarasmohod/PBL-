import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Search, HeartPulse } from 'lucide-react';
import { useState } from 'react';
import { HOSPITALS_NETWORK, STATES, RICH_DISEASES } from '../lib/mockData';
import { useLanguage } from '../context/LanguageContext';

export function Home() {
  const { t } = useLanguage();
  const [selectedState, setSelectedState] = useState('');

  const filteredHospitals = selectedState 
    ? HOSPITALS_NETWORK.filter(h => h.state === selectedState) 
    : HOSPITALS_NETWORK;

  return (
    <div className="flex flex-col min-h-screen font-sans bg-[#faf9f6]">
      
      {/* Hero Section */}
      <section className="relative min-h-[85vh] bg-slate-900 overflow-hidden flex items-center">
        {/* Modern clean background image instead of previous dark one */}
        <div className="absolute inset-0 z-0">
           <img 
             src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?q=80&w=2853&auto=format&fit=crop" 
             className="w-full h-full object-cover opacity-70 object-center"
             alt="Big modern hospital building exterior"
           />
           <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-slate-900/10"></div>
        </div>

        <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25, delay: 0.1 }}
            >
              <h1 className="text-6xl md:text-[5rem] font-black tracking-tight text-white mb-6 leading-[1.05]">
                 {t.heroTitle}
              </h1>
              <p className="text-xl md:text-2xl text-slate-200 mb-10 max-w-2xl leading-relaxed font-medium">
                Addressing system fragmentation with a unified, reliable, and intelligent digital healthcare ecosystem. Instant access to EHR, zero downtime.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link to="/login" className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-black text-slate-900 bg-amber-400 rounded-full transition-colors shadow-2xl hover:bg-amber-300 uppercase tracking-widest">
                    {t.bookAppt}
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link to="/login" className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-black text-white bg-slate-800/80 rounded-full hover:bg-slate-700 transition-colors border border-slate-600 backdrop-blur-md uppercase tracking-widest">
                    {t.findDoctors}
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Floating Action Bar / Search */}
      <section className="relative z-20 -mt-16 mb-16 px-4">
        <div className="max-w-[1200px] mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 25, delay: 0.2 }}
            className="bg-white rounded-[2rem] p-4 shadow-2xl border border-slate-100 flex flex-col md:flex-row items-center gap-4"
          >
            <div className="flex-1 w-full px-5 border-b md:border-b-0 md:border-r border-slate-100 flex flex-col py-2">
               <label className="text-xs font-black tracking-widest text-slate-400 uppercase mb-1">{t.state}</label>
               <select 
                 value={selectedState} 
                 onChange={(e) => setSelectedState(e.target.value)}
                 className="w-full bg-transparent text-slate-900 font-extrabold text-lg focus:outline-none appearance-none"
               >
                 <option value="">All States</option>
                 {STATES.map(s => <option key={s} value={s}>{s}</option>)}
               </select>
            </div>
            <div className="flex-1 w-full px-5 border-b md:border-b-0 md:border-r border-slate-100 flex flex-col py-2">
               <label className="text-xs font-black tracking-widest text-slate-400 uppercase mb-1">{t.city}</label>
               <select className="w-full bg-transparent text-slate-900 font-extrabold text-lg focus:outline-none appearance-none">
                 <option>All Cities</option>
                 {selectedState && filteredHospitals.flatMap(h => h.cities).map(city => <option key={city} value={city}>{city}</option>)}
               </select>
            </div>
            <div className="flex-2 w-full px-5 flex flex-col relative py-2">
               <label className="text-xs font-black tracking-widest text-slate-400 uppercase mb-1">Search Filter</label>
               <input type="text" placeholder="Search Hospitals, Doctors, Specialities" className="w-full bg-transparent text-slate-900 font-extrabold text-lg focus:outline-none placeholder-slate-300" />
            </div>
            <button className="h-16 w-16 md:w-20 md:h-20 bg-emerald-600 rounded-[1.5rem] flex items-center justify-center text-white hover:bg-emerald-500 transition-colors shadow-xl shadow-emerald-600/30 flex-shrink-0">
               <Search className="h-8 w-8 font-bold" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Apollo Hospitals Network Section Clone */}
      <section className="py-16 bg-[#faf9f6]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
            <div className="max-w-3xl">
              <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight leading-snug mb-4">
                MedSync Network: Delivering Advanced Healthcare Across The Country
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed font-semibold">
                With a nationwide presence spanning multiple locations, clinics, diagnostic centers, and an extensive telemedicine network, MedSync ensures advanced healthcare access across major cities.
              </p>
            </div>
            <button className="flex-shrink-0 bg-slate-900 text-white px-6 py-4 rounded-full font-black uppercase tracking-wider text-sm flex items-center gap-2 hover:bg-slate-800 transition-colors shadow-md">
              {t.exploreLocations} <ArrowRight className="h-5 w-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
             {filteredHospitals.map((h, i) => (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, type: 'spring' }}
                  key={h.state}
                  className="bg-white rounded-[2rem] p-6 flex flex-col gap-6 shadow-sm border border-slate-100 hover:shadow-2xl hover:border-emerald-300 transition-all group cursor-pointer"
                >
                   <div>
                     <span className="text-emerald-600 font-black text-xs uppercase tracking-widest">{h.state} Region</span>
                     <h3 className="text-3xl font-black text-slate-900 mt-2 mb-2 group-hover:text-emerald-700 transition-colors">{h.cities[0]}</h3>
                     <span className="text-sm font-bold text-slate-500">{h.clinics.length} Center(s) Found</span>
                   </div>
                   <div className="mt-auto flex flex-wrap gap-2">
                     {h.clinics.slice(0,3).map(c => (
                        <span key={c} className="bg-slate-100 text-slate-700 text-xs font-bold px-3 py-1.5 rounded-lg">{c}</span>
                     ))}
                     {h.clinics.length > 3 && <span className="bg-slate-100 text-slate-700 text-xs font-bold px-3 py-1.5 rounded-lg">+{h.clinics.length - 3}</span>}
                   </div>
                </motion.div>
             ))}
          </div>
        </div>
      </section>

      {/* Disease Information Section */}
      <section className="py-24 bg-white border-t border-slate-100 mt-auto">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight mb-4">Health Conditions A-Z</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto font-semibold">Understand common conditions and empowering yourself to take action towards wellness.</p>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
             {RICH_DISEASES.slice(0, 4).map((d, i) => (
               <motion.div 
                 whileHover={{ y: -10 }}
                 key={d.name}
                 className="bg-slate-50 rounded-[2.5rem] p-8 border border-slate-100 hover:border-emerald-400 transition-colors group cursor-pointer shadow-sm hover:shadow-2xl flex flex-col"
               >
                 <div className="h-16 w-16 bg-white rounded-2xl shadow-sm text-emerald-600 flex items-center justify-center mb-6 border border-slate-100 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                    <HeartPulse className="h-8 w-8" />
                 </div>
                 <h3 className="text-2xl font-black text-slate-900 mb-4">{d.name}</h3>
                 <p className="text-slate-600 mb-8 text-sm leading-relaxed font-medium flex-1">{d.desc}</p>
                 <div className="bg-emerald-50/80 rounded-2xl p-5 border border-emerald-100 mt-auto">
                   <span className="block text-xs font-black text-emerald-800 uppercase tracking-widest mb-2">Management</span>
                   <p className="text-sm font-bold text-emerald-900 line-clamp-2">{d.treatments.join(', ')}</p>
                 </div>
               </motion.div>
             ))}
           </div>
        </div>
      </section>
      
    </div>
  );
}
