import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, MapPin, Star, Clock, UserSquare2, Sparkles, Navigation } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { EXTENDED_DOCTORS, EXTENDED_HOSPITALS, SPECIALTIES } from '../lib/mockData';
import { cn } from '../lib/utils';

export function Directory() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSpec = searchParams.get('spec') || 'Cardiology';
  
  const [activeTab, setActiveTab] = useState<'doctors' | 'hospitals'>('doctors');
  const [activeSpec, setActiveSpec] = useState(initialSpec);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDoctors = EXTENDED_DOCTORS.filter(d => 
     d.spec === activeSpec && 
     (d.name.toLowerCase().includes(searchQuery.toLowerCase()) || d.hospital.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const filteredHospitals = EXTENDED_HOSPITALS.filter(h => 
     h.specialties.includes(activeSpec) && 
     (h.name.toLowerCase().includes(searchQuery.toLowerCase()) || h.city.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-24">
      {/* Search Header */}
      <div className="bg-slate-900 pt-12 pb-24 relative overflow-hidden">
         <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2000&auto=format&fit=crop')] bg-cover mix-blend-overlay"></div>
         <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <h1 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">Medical Services Directory</h1>
            <p className="text-slate-300 font-medium text-lg max-w-2xl mx-auto mb-10">Search our extensive network of elite specialized clinicians and verified hospital facilities across the nation.</p>
            
            <div className="max-w-3xl mx-auto relative flex items-center">
               <Search className="absolute left-6 h-6 w-6 text-slate-400" />
               <input 
                 type="text" 
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)}
                 placeholder="Search by doctor name, hospital, or city..." 
                 className="w-full bg-white rounded-full py-5 pl-16 pr-6 font-bold text-lg text-slate-800 focus:outline-none focus:ring-4 focus:ring-emerald-500/30 shadow-2xl" 
               />
            </div>
         </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
         
         <div className="bg-white/90 backdrop-blur-md rounded-3xl p-4 shadow-xl border border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
            <div className="flex bg-slate-100 rounded-2xl p-1 w-full md:w-auto overflow-x-auto hide-scrollbar">
               <button onClick={() => setActiveTab('doctors')} className={cn("px-8 py-3 rounded-xl font-black text-sm uppercase tracking-widest whitespace-nowrap transition-all", activeTab === 'doctors' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500 hover:text-slate-800')}>
                 Specialists ({filteredDoctors.length})
               </button>
               <button onClick={() => setActiveTab('hospitals')} className={cn("px-8 py-3 rounded-xl font-black text-sm uppercase tracking-widest whitespace-nowrap transition-all", activeTab === 'hospitals' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-800')}>
                 Hospitals ({filteredHospitals.length})
               </button>
            </div>
            
            <select 
              value={activeSpec} 
              onChange={(e) => { setActiveSpec(e.target.value); setSearchParams({ spec: e.target.value })}}
              className="bg-slate-50 border-2 border-slate-200 text-slate-900 font-bold px-6 py-3 rounded-xl w-full md:w-64 focus:outline-none focus:border-emerald-500"
            >
              {SPECIALTIES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
         </div>

         {/* Grid Results */}
         <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
               {activeTab === 'doctors' ? (
                 filteredDoctors.map(doc => (
                    <motion.div layout initial={{opacity:0, scale:0.9}} animate={{opacity:1, scale:1}} exit={{opacity:0, scale:0.9}} key={doc.id} className="bg-white rounded-[2rem] p-8 border border-slate-200 shadow-sm hover:shadow-2xl hover:border-emerald-300 transition-all group flex flex-col">
                       <div className="flex justify-between items-start mb-6">
                         <div className="flex gap-4 items-center">
                           <div className="h-16 w-16 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-emerald-100 group-hover:text-emerald-600 transition-colors">
                              <UserSquare2 className="h-8 w-8" />
                           </div>
                           <div>
                             <h3 className="font-black text-xl text-slate-900">{doc.name}</h3>
                             <p className="font-bold text-emerald-600 text-sm">{doc.spec} &bull; {doc.exp}</p>
                           </div>
                         </div>
                         <div className="bg-slate-50 px-3 py-1 rounded-lg text-xs font-black text-slate-500">₹{doc.fee}</div>
                       </div>
                       
                       <p className="text-sm font-medium text-slate-500 leading-relaxed mb-6 flex-1 line-clamp-3">{doc.about}</p>
                       
                       <div className="bg-slate-50 rounded-2xl p-4 mb-6 border border-slate-100">
                          <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-1 flex items-center gap-1"><MapPin className="h-3 w-3" /> Practicing at</p>
                          <p className="font-bold text-sm text-slate-800">{doc.hospital}, {doc.city}</p>
                       </div>

                       <div className="mt-auto">
                          {doc.available ? (
                             <button className="w-full bg-emerald-600 text-white font-black uppercase tracking-widest text-sm py-4 rounded-2xl shadow-lg shadow-emerald-600/20 hover:bg-emerald-500 transition-all active:scale-95 flex items-center justify-center gap-2">
                               <Clock className="h-5 w-5" /> Book (Next: {doc.nextSlot})
                             </button>
                          ) : (
                             <button disabled className="w-full bg-slate-100 text-slate-400 font-black uppercase tracking-widest text-sm py-4 rounded-2xl flex items-center justify-center gap-2 cursor-not-allowed">
                               Slot Unavailable
                             </button>
                          )}
                       </div>
                    </motion.div>
                 ))
               ) : (
                 filteredHospitals.map(hosp => (
                    <motion.div layout initial={{opacity:0, scale:0.9}} animate={{opacity:1, scale:1}} exit={{opacity:0, scale:0.9}} key={hosp.id} className="bg-white rounded-[2rem] p-8 border border-slate-200 shadow-sm hover:shadow-2xl hover:border-blue-300 transition-all group flex flex-col">
                       <div className="mb-6">
                         <div className="flex justify-between items-start mb-2">
                            <h3 className="font-black text-2xl text-slate-900 leading-tight pr-4">{hosp.name}</h3>
                            <div className="flex items-center gap-1 bg-amber-50 text-amber-600 px-2 py-1 rounded-lg font-bold text-sm">
                               <Star className="h-4 w-4 fill-amber-500" /> {hosp.rating}
                            </div>
                         </div>
                         <p className="font-bold text-slate-500 text-sm flex items-center gap-1"><Navigation className="h-4 w-4" /> {hosp.city}</p>
                       </div>
                       
                       <p className="text-sm font-medium text-slate-500 leading-relaxed mb-6 flex-1 line-clamp-3">{hosp.about}</p>
                       
                       <div className="flex flex-wrap gap-2 mb-8">
                         {hosp.specialties.map(s => (
                           <span key={s} className="bg-blue-50 text-blue-600 px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap">{s}</span>
                         ))}
                         <span className="bg-slate-100 text-slate-500 px-3 py-1.5 rounded-lg text-xs font-bold">{hosp.beds} Beds</span>
                       </div>

                       <div className="mt-auto">
                          <button className="w-full bg-slate-900 text-white font-black uppercase tracking-widest text-sm py-4 rounded-2xl shadow-lg shadow-slate-900/20 hover:bg-blue-600 transition-all active:scale-95 flex items-center justify-center gap-2">
                            <Sparkles className="h-5 w-5" /> View Clinical Services
                          </button>
                       </div>
                    </motion.div>
                 ))
               )}
            </AnimatePresence>
         </div>

         {activeTab === 'doctors' && filteredDoctors.length === 0 && (
            <div className="text-center py-20 bg-white rounded-[2rem] border border-slate-200">
               <Search className="h-12 w-12 text-slate-300 mx-auto mb-4" />
               <h3 className="font-black text-xl text-slate-900">No Specialists Found</h3>
               <p className="text-slate-500 font-medium">Try lowering your search criteria or selecting a different specialty.</p>
            </div>
         )}
         {activeTab === 'hospitals' && filteredHospitals.length === 0 && (
            <div className="text-center py-20 bg-white rounded-[2rem] border border-slate-200">
               <Search className="h-12 w-12 text-slate-300 mx-auto mb-4" />
               <h3 className="font-black text-xl text-slate-900">No Hospitals Found</h3>
               <p className="text-slate-500 font-medium">Try lowering your search criteria or selecting a different specialty.</p>
            </div>
         )}

      </div>
    </div>
  );
}
