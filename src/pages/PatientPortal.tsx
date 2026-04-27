import { useState, useEffect, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar as CalendarIcon, FileText, Pill, Video, Download, CheckCircle2, AlertCircle, Clock, Search, FileBadge2, Activity, Map as MapIcon, UserCircle, LogOut, Settings, X, Edit3, Building2, Star, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { jsPDF } from 'jspdf';
import { cn } from '../lib/utils';
import { LAB_REPORTS, PRESCRIPTIONS, DOCTORS, EXTENDED_DOCTORS, APPOINTMENTS, SPECIALTY_GROUPS, HOSPITALS_DATA } from '../lib/mockData';
import { useLanguage } from '../context/LanguageContext';

export function PatientPortal() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [activeTab, setActiveTab] = useState<'reminders' | 'schedule' | 'hospitals' | 'vault' | 'telemed' | 'explore'>('reminders');
  const [offlineMode, setOfflineMode] = useState(!navigator.onLine);
  
  // Schedule state
  const [myAppointments, setMyAppointments] = useState(APPOINTMENTS.filter(a => a.patient === 'Santosh Kumar'));
  const [bookingStatus, setBookingStatus] = useState<'idle' | 'success'>('idle');
  
  // Booking Filters
  const [bookingCity, setBookingCity] = useState('');
  const [bookingSpec, setBookingSpec] = useState('');
  
  // Hospital Search State
  const [searchHopsitalQuery, setSearchHopsitalQuery] = useState('');
  const [searchHospitalCity, setSearchHospitalCity] = useState('');
  const [hospitals, setHospitals] = useState(HOSPITALS_DATA);
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | null>(null);

  useEffect(() => {
    // Initial fetch of hospitals
    const initFetch = async () => {
      try {
        const res = await fetch('/api/hospitals/search');
        if(res.ok) {
           const json = await res.json();
           if(json.data && json.data.length > 0) {
             const mapped = json.data.map((h: any) => ({
                id: h.id,
                name: h.hospital_name,
                address: `${h.city}, ${h.state}`,
                rating: h.rating,
                contact: h.contact,
                lat: h.lat,
                lng: h.lng,
                specialties: typeof h.specialties === 'string' ? h.specialties.split(', ') : h.specialties,
                city: h.city
             }));
             setHospitals(mapped);
           }
        }
      } catch (e) {
         console.error('Failed initial fetch, using mock', e);
      }
    };
    initFetch();
  }, []);

  const fetchNearbyHospitals = async () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(async (position) => {
        setUserLocation({ lat: position.coords.latitude, lng: position.coords.longitude });
        
        try {
          const res = await fetch(`/api/hospitals/nearby?lat=${position.coords.latitude}&lng=${position.coords.longitude}`);
          const json = await res.json();
          if (json.data) {
            // Map the API schema to our UI schema
            const mapped = json.data.map((h: any) => ({
              id: h.id,
              name: h.hospital_name,
              address: `${h.city}, ${h.state}`,
              rating: h.rating,
              contact: h.contact,
              lat: h.lat,
              lng: h.lng,
              specialties: h.specialties.split(', '),
              city: h.city
            }));
            setHospitals(mapped);
            alert("Location detected! Showing nearest hospitals from backend API.");
          }
        } catch (e) {
          console.error('API fetch failed, falling back to local.', e);
        }
      });
    } else {
      alert("Geolocation is not supported by your browser");
    }
  };

  const handleFilterHospitals = async () => {
    try {
      const url = new URL('/api/hospitals/search', window.location.origin);
      if (searchHospitalCity) url.searchParams.append('city', searchHospitalCity);
      if (searchHopsitalQuery) url.searchParams.append('query', searchHopsitalQuery);
      
      const res = await fetch(url.toString());
      const json = await res.json();
      
      if (json.data) {
        const mapped = json.data.map((h: any) => ({
          id: h.id,
          name: h.hospital_name,
          address: `${h.city}, ${h.state}`,
          rating: h.rating,
          contact: h.contact,
          lat: h.lat,
          lng: h.lng,
          specialties: h.specialties.split(', '),
          city: h.city
        }));
        setHospitals(mapped);
      }
    } catch (e) {
       console.error("Search API failed", e);
    }
  };
  
  // Telemed State
  const [telemedStatus, setTelemedStatus] = useState<'idle' | 'waiting' | 'connected'>('idle');

  const handleBookAppointment = (e: FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const data = new FormData(form);
    const docId = data.get('doctor') as string;
    const matchedDoc = EXTENDED_DOCTORS.find(d => d.id === docId);
    
    const newAppointment = {
      id: `A${Math.floor(Math.random() * 1000)}`,
      patient: 'Santosh Kumar',
      date: data.get('date') as string,
      time: data.get('time') as string,
      status: 'Current',
      type: data.get('reason') as string || 'General Consultation',
      doctor: matchedDoc ? matchedDoc.name : 'Unknown Doctor'
    };
    
    setMyAppointments(prev => [...prev, newAppointment]);
    setBookingStatus('success');
    form.reset();
    setBookingCity('');
    setBookingSpec('');
    setTimeout(() => setBookingStatus('idle'), 3000);
  };

  const cancelAppointment = (id: string) => {
    if(confirm("Are you sure you want to cancel this appointment?")) {
      setMyAppointments(prev => prev.filter(a => a.id !== id));
    }
  };
  
  const [meds, setMeds] = useState([
    { id: 1, time: '08:00 AM', name: 'Lisinopril 10mg', taken: false, type: 'Blood Pressure' },
    { id: 2, time: '01:00 PM', name: 'Atorvastatin 20mg', taken: false, type: 'Cholesterol' },
    { id: 3, time: '08:00 PM', name: 'Metformin 500mg', taken: false, type: 'Diabetes' }
  ]);
  const [editingMedTime, setEditingMedTime] = useState<number | null>(null);
  const [editTimeValue, setEditTimeValue] = useState("");

  const toggleTaken = (id: number) => {
    setMeds(meds.map(m => m.id === id ? { ...m, taken: !m.taken } : m));
  };

  const saveMedTime = (id: number) => {
    if (editTimeValue) {
       // Convert 24h to 12h formatting roughly
       const [hours, mins] = editTimeValue.split(':');
       const h = parseInt(hours);
       const ampm = h >= 12 ? 'PM' : 'AM';
       const formattedH = h % 12 || 12;
       const newTimeStr = `${formattedH < 10 ? '0'+formattedH : formattedH}:${mins} ${ampm}`;
       setMeds(meds.map(m => m.id === id ? { ...m, time: newTimeStr } : m));
    }
    setEditingMedTime(null);
  }

  const [notificationStatus, setNotificationStatus] = useState<'idle' | 'granted' | 'denied'>('idle');

  useEffect(() => {
    const handleOnline = () => setOfflineMode(false);
    const handleOffline = () => setOfflineMode(true);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const requestNotifications = () => {
    if ('Notification' in window) {
      Notification.requestPermission().then(permission => {
        setNotificationStatus(permission === 'granted' ? 'granted' : 'denied');
        if (permission === 'granted') {
          new Notification("MedSync Alerts Enabled", { body: "You will now receive medication reminders." });
        }
      });
    }
  };

  const downloadPDF = (type: 'Report' | 'Prescription', item: any) => {
    const doc = new jsPDF();
    
    // Background blocks for a cleaner look
    doc.setFillColor(245, 247, 250); // Light blue-gray
    doc.rect(0, 0, 210, 297, 'F');
    
    doc.setFillColor(255, 255, 255);
    doc.roundedRect(10, 10, 190, 277, 5, 5, 'F');
    
    // Hospital Branding Header
    doc.setFillColor(15, 76, 92); // Dark blue green
    doc.roundedRect(10, 10, 190, 40, 5, 5, 'F');
    
    doc.setFontSize(26);
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.text(`MedSync Network`, 20, 28);
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`Digital Center of Excellence • info@medsync.health • +91-1800-456-7890`, 20, 36);

    // Document Title Flag
    doc.setFillColor(16, 185, 129); // Emerald 500
    doc.rect(10, 60, 5, 20, 'F');
    doc.setFontSize(22);
    doc.setTextColor(30, 41, 59);
    doc.setFont('helvetica', 'bold');
    doc.text(`Official ${type}`, 20, 75);

    // Patient Information Grid
    doc.setFontSize(10);
    doc.setTextColor(100, 116, 139);
    doc.text('PATIENT INFORMATION', 20, 95);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(30, 41, 59);
    doc.text('Santosh Kumar', 20, 102);
    doc.setFont('helvetica', 'normal');
    doc.text('ID: PT-9021-AX', 20, 108);
    doc.text('DOB: 12-May-1980', 20, 114);
    
    // Auth Info Grid
    doc.setTextColor(100, 116, 139);
    doc.text('ISSUED ON', 120, 95);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(30, 41, 59);
    doc.text(`${item.date || new Date().toISOString().split('T')[0]}`, 120, 102);
    
    if(item.doctor) {
       doc.setFont('helvetica', 'normal');
       doc.text(`Authorized by:`, 120, 108);
       doc.text(`${item.doctor}`, 120, 114);
    }
    
    doc.setDrawColor(226, 232, 240);
    doc.line(20, 125, 190, 125);

    // Body
    doc.setFontSize(14);
    doc.setTextColor(15, 76, 92);
    doc.setFont('helvetica', 'bold');
    
    if (type === 'Report') {
      doc.text(`Test Name: ${item.title}`, 20, 140);
      doc.setFontSize(11);
      doc.setTextColor(51, 65, 85);
      doc.setFont('helvetica', 'normal');
      const lines = doc.splitTextToSize(item.detail, 170);
      doc.text(lines, 20, 150);
    } else {
      doc.text("Prescribed Medications:", 20, 140);
      doc.setFontSize(11);
      doc.setTextColor(51, 65, 85);
      doc.setFont('helvetica', 'normal');
      const medLines = doc.splitTextToSize(item.meds, 170);
      doc.text(medLines, 20, 150);
      
      let nextY = 160 + (medLines.length * 5);
      doc.setFontSize(12);
      doc.setTextColor(15, 76, 92);
      doc.setFont('helvetica', 'bold');
      doc.text("Clinical Notes / Advice:", 20, nextY);
      
      doc.setFontSize(11);
      doc.setTextColor(51, 65, 85);
      doc.setFont('helvetica', 'normal');
      const notes = doc.splitTextToSize(item.notes, 170);
      doc.text(notes, 20, nextY + 10);
    }
    
    // Footer
    doc.setFontSize(9);
    doc.setTextColor(148, 163, 184);
    doc.text(`Digitally verified at MedSync Platform • Page 1 of 1 • UID: ${item.id}`, 20, 275);
    doc.setDrawColor(16, 185, 129);
    doc.setLineWidth(0.5);
    doc.line(20, 278, 190, 278);

    doc.save(`MedSync_${type}_${item.id}.pdf`);
  };

  return (
    <div className="bg-slate-50 min-h-screen font-sans pb-32">
      {/* Header */}
      <header className="bg-slate-900 border-b border-slate-800 shrink-0 sticky top-0 z-40 shadow-sm">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
             <div className="bg-emerald-500/20 p-2.5 rounded-xl border border-emerald-500/30">
                <Activity className="h-6 w-6 text-emerald-400" />
             </div>
             <h1 className="text-xl md:text-2xl font-black text-white tracking-tight">Patient<span className="text-emerald-400">Portal</span></h1>
          </div>
          
          <div className="flex items-center gap-4">
             {!offlineMode && notificationStatus !== 'granted' && (
                <button onClick={requestNotifications} className="hidden md:flex items-center gap-2 bg-slate-800 text-slate-300 px-4 py-2 rounded-full text-sm font-bold hover:bg-slate-700 transition">
                  <AlertCircle className="h-4 w-4 text-amber-500" /> Web Alerts Off
                </button>
             )}
             
             {/* Profile Dropdown */}
             <div className="relative">
               <button 
                 onClick={() => setShowProfileMenu(!showProfileMenu)}
                 className="flex items-center gap-3 bg-slate-800 hover:bg-slate-700 pr-4 pl-1 py-1 rounded-full border border-slate-700 transition-colors"
               >
                 <div className="h-10 w-10 bg-gradient-to-tr from-emerald-500 to-blue-500 rounded-full flex items-center justify-center shadow-inner border-2 border-slate-800">
                    <span className="text-white font-black text-sm tracking-widest leading-none mt-0.5">SK</span>
                 </div>
                 <div className="hidden md:block text-left">
                   <div className="text-white font-bold text-sm leading-tight">Santosh Kumar</div>
                   <div className="text-slate-400 font-bold text-xs">Patient ID: 9021</div>
                 </div>
               </button>

               <AnimatePresence>
                 {showProfileMenu && (
                   <motion.div 
                     initial={{ opacity: 0, y: 10, scale: 0.95 }}
                     animate={{ opacity: 1, y: 0, scale: 1 }}
                     exit={{ opacity: 0, y: 10, scale: 0.95 }}
                     className="absolute right-0 mt-3 w-56 bg-slate-800 rounded-2xl shadow-2xl border border-slate-700 py-2 z-50 overflow-hidden"
                   >
                     <div className="px-5 py-3 border-b border-slate-700 mb-2 md:hidden">
                        <div className="text-white font-bold text-sm">Santosh Kumar</div>
                        <div className="text-emerald-400 font-black text-xs">ID: 9021</div>
                     </div>
                     <button className="w-full text-left px-5 py-2.5 text-sm font-bold text-slate-300 hover:bg-slate-700 hover:text-white transition flex items-center gap-3">
                       <Settings className="h-4 w-4" /> {t.settings || "Settings"}
                     </button>
                     <button 
                       onClick={() => navigate('/login')}
                       className="w-full text-left px-5 py-2.5 text-sm font-bold text-rose-400 hover:bg-rose-500/10 hover:text-rose-300 transition flex items-center gap-3"
                     >
                       <LogOut className="h-4 w-4" /> {t.logout || "Logout"}
                     </button>
                   </motion.div>
                 )}
               </AnimatePresence>
             </div>
          </div>
        </div>
      </header>

      {offlineMode && (
         <div className="bg-rose-50 border-b border-rose-200 py-3 text-center">
            <p className="text-rose-600 font-bold text-sm flex items-center justify-center gap-2">
               <AlertCircle className="h-4 w-4" /> Offline Mode: Viewing cached data. Some features restricted.
            </p>
         </div>
      )}

      {/* Main Content */}
      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 flex flex-col gap-10">
        
        {/* Dynamic Modern Greeting */}
        <div className="bg-blue-600 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden shadow-2xl shadow-blue-900/20">
           <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2"></div>
           <h2 className="text-4xl md:text-5xl font-black mb-2 tracking-tight">
             {t.welcomePatient}, Santosh!
           </h2>
           <p className="text-blue-100 text-lg font-medium max-w-xl">
             Your health dashboard is updated. You have {meds.filter(m => !m.taken).length} medications remaining today.
           </p>
        </div>

        <div className="flex-1 w-full max-w-5xl mx-auto">
            {activeTab === 'reminders' && (
              <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-slate-200">
                <div className="flex justify-between items-end mb-8">
                  <div>
                    <h2 className="text-3xl font-black text-slate-900 mb-2">Today's Protocol</h2>
                    <p className="text-slate-500 font-medium tracking-wide">Stay on track with your prescribed routine.</p>
                  </div>
                  <div className="text-right">
                    <div className="text-5xl font-black text-emerald-500">{Math.round((meds.filter(m=>m.taken).length / meds.length) * 100)}%</div>
                    <div className="text-xs font-black uppercase tracking-widest text-slate-400">Completion</div>
                  </div>
                </div>

                {!offlineMode && notificationStatus !== 'granted' && (
                  <div className="bg-amber-50 border border-amber-200 rounded-3xl p-6 mb-8 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                       <div className="h-12 w-12 bg-amber-100 text-amber-500 rounded-full flex items-center justify-center shrink-0">
                          <AlertCircle className="h-6 w-6" />
                       </div>
                       <div>
                         <h4 className="text-amber-900 font-bold mb-1">Medication & Appointment Alerts</h4>
                         <p className="text-amber-700 text-sm font-medium">Enable push notifications to never miss a dose or visit.</p>
                       </div>
                    </div>
                    <button onClick={requestNotifications} className="bg-amber-500 hover:bg-amber-600 text-white font-black uppercase tracking-widest text-xs px-6 py-3 rounded-full transition shadow-md whitespace-nowrap">
                       Enable Alerts
                    </button>
                  </div>
                )}

                <div className="space-y-4">
                  {meds.map((med) => (
                    <motion.div layout key={med.id} className={cn("p-6 rounded-3xl border-2 flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all duration-300 group", med.taken ? 'border-emerald-100 bg-emerald-50/50' : 'border-slate-100 bg-white hover:border-blue-200 hover:shadow-lg hover:shadow-blue-900/5')}>
                      <div className="flex items-center gap-6">
                        <div className={cn("h-14 w-14 rounded-2xl flex items-center justify-center shrink-0 transition-colors", med.taken ? 'bg-emerald-100' : 'bg-blue-50 text-blue-500 group-hover:bg-blue-500 group-hover:text-white')}>
                          {med.taken ? <CheckCircle2 className="h-7 w-7 text-emerald-500" /> : <Pill className="h-7 w-7" />}
                        </div>
                        <div>
                          <h4 className={cn("text-xl font-black mb-1 transition-all", med.taken ? 'text-emerald-900 line-through decoration-emerald-300' : 'text-slate-900')}>{med.name}</h4>
                          <div className="flex items-center gap-3">
                            <span className={cn("text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full", med.taken ? 'bg-emerald-200 text-emerald-800' : 'bg-slate-100 text-slate-500')}>
                              {med.type}
                            </span>
                            
                            {editingMedTime === med.id ? (
                               <div className="flex items-center gap-2">
                                 <input type="time" autoFocus className="bg-white border rounded px-2 py-1 text-xs" onChange={(e) => setEditTimeValue(e.target.value)} />
                                 <button onClick={() => saveMedTime(med.id)} className="bg-blue-600 text-white text-xs px-2 py-1 rounded font-bold">Save</button>
                               </div>
                            ) : (
                               <span className="flex items-center gap-1.5 text-sm font-bold text-slate-500">
                                 <Clock className="h-4 w-4" /> {med.time}
                                 <button onClick={() => setEditingMedTime(med.id)} className="text-blue-500 hover:text-blue-700 ml-1"><Edit3 className="h-3.5 w-3.5"/></button>
                               </span>
                            )}
                          </div>
                        </div>
                      </div>
                      <button 
                        onClick={() => toggleTaken(med.id)} 
                        className={cn("px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-sm transition-all active:scale-95", med.taken ? 'bg-slate-200 text-slate-600 hover:bg-slate-300' : 'bg-slate-900 text-white shadow-xl shadow-slate-900/10 hover:bg-emerald-500 hover:shadow-emerald-500/20')}
                      >
                        {med.taken ? 'Undo' : 'Mark Taken'}
                      </button>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'schedule' && (
              <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-slate-200">
                <h2 className="text-3xl font-black text-slate-900 mb-8">Appointments & Scheduling</h2>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                  {/* Left: Upcoming Appointments */}
                  <div>
                    <h3 className="text-xl font-black tracking-wide text-slate-900 mb-6 flex items-center gap-3">
                       <CalendarIcon className="text-blue-500 h-6 w-6" /> My Upcoming Visits
                    </h3>
                    <div className="space-y-4">
                      {myAppointments.length === 0 ? (
                         <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 text-center text-slate-500 font-bold">No upcoming appointments.</div>
                      ) : (
                        myAppointments.map(app => (
                          <div key={app.id} className="p-6 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-between group">
                            <div>
                               <div className="font-black text-slate-900 text-lg mb-1">{app.type}</div>
                               {(app as any).doctor && (
                                 <div className="text-sm font-semibold text-slate-700 mb-2">with {(app as any).doctor}</div>
                               )}
                               <div className="text-sm font-bold tracking-wide uppercase text-slate-500 flex gap-4">
                                 <span>{app.date}</span>
                                 <span>{app.time}</span>
                               </div>
                            </div>
                            <div className="flex flex-col items-end gap-2">
                              <span className={cn("px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border", app.status === 'Approved' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-700 border-amber-200')}>
                                 {app.status}
                              </span>
                              <button onClick={() => cancelAppointment(app.id)} className="text-[10px] font-bold text-rose-500 hover:text-rose-700 underline uppercase">Cancel</button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                  {/* Right: Booking Form */}
                  <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200">
                    <h3 className="text-xl font-black tracking-wide text-slate-900 mb-6">Book New Appointment</h3>
                    
                    {bookingStatus === 'success' && (
                      <div className="bg-emerald-100 border border-emerald-200 text-emerald-800 p-4 rounded-2xl mb-6 flex items-center gap-3 font-bold">
                        <CheckCircle2 className="h-6 w-6 text-emerald-600" /> Appointment requested successfully!
                      </div>
                    )}

                    <form className="space-y-5" onSubmit={handleBookAppointment}>
                      <div>
                        <label className="block text-xs font-black tracking-widest text-slate-500 uppercase mb-2 ml-1">1. Select Location</label>
                        <select 
                          required 
                          value={bookingCity}
                          onChange={(e) => { setBookingCity(e.target.value); setBookingSpec(''); }}
                          className="w-full bg-white border border-slate-200 rounded-2xl px-5 py-4 focus:outline-none focus:border-blue-500 font-bold text-slate-800 appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%231e293b%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-[length:12px_12px] bg-no-repeat bg-[position:right_1rem_center]"
                        >
                           <option value="">Where do you live?</option>
                           <option value="Bangalore">Bangalore</option>
                           <option value="Chennai">Chennai</option>
                           <option value="Delhi">Delhi</option>
                           <option value="Hyderabad">Hyderabad</option>
                           <option value="Mumbai">Mumbai</option>
                           <option value="Kochi">Kochi</option>
                           <option value="Ahmedabad">Ahmedabad</option>
                           <option value="Kolkata">Kolkata</option>
                        </select>
                      </div>

                      {bookingCity && (
                        <div>
                          <label className="block text-xs font-black tracking-widest text-slate-500 uppercase mb-2 ml-1">2. Select Specialty</label>
                          <select 
                            required 
                            value={bookingSpec}
                            onChange={(e) => setBookingSpec(e.target.value)}
                            className="w-full bg-white border border-slate-200 rounded-2xl px-5 py-4 focus:outline-none focus:border-blue-500 font-bold text-slate-800 appearance-none"
                          >
                             <option value="">Select Medical Specialty</option>
                             {SPECIALTY_GROUPS.map(group => (
                               <optgroup key={group.name} label={group.name}>
                                 {group.specialties.map(spec => (
                                   <option key={spec} value={spec}>{spec}</option>
                                 ))}
                               </optgroup>
                             ))}
                          </select>
                        </div>
                      )}

                      {bookingCity && bookingSpec && (
                        <div>
                          <label className="block text-xs font-black tracking-widest text-slate-500 uppercase mb-2 ml-1">3. Select Doctor</label>
                          <select name="doctor" required className="w-full bg-white border border-slate-200 rounded-2xl px-5 py-4 focus:outline-none focus:border-blue-500 font-bold text-slate-800 appearance-none">
                             <option value="">Available Doctors...</option>
                             {EXTENDED_DOCTORS.filter(d => d.available && d.city === bookingCity && d.spec === bookingSpec).map(doc => (
                               <option key={doc.id} value={doc.id}>{doc.name} - {doc.exp}</option>
                             ))}
                             {/* Fallback if no specific doctor matches strict criteria in mock data */}
                             {EXTENDED_DOCTORS.filter(d => d.available && d.city === bookingCity && d.spec === bookingSpec).length === 0 && (
                               <option disabled>No specific doctors found. Please call support.</option>
                             )}
                          </select>
                        </div>
                      )}

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-black tracking-widest text-slate-500 uppercase mb-2 ml-1">Date</label>
                          <input name="date" type="date" required className="w-full bg-white border border-slate-200 rounded-2xl px-5 py-4 focus:outline-none focus:border-blue-500 font-bold text-slate-800" />
                        </div>
                        <div>
                          <label className="block text-xs font-black tracking-widest text-slate-500 uppercase mb-2 ml-1">Time</label>
                          <select name="time" required className="w-full bg-white border border-slate-200 rounded-2xl px-5 py-4 focus:outline-none focus:border-blue-500 font-bold text-slate-800 appearance-none">
                            <option value="">Select Time</option>
                            <option value="08:00 AM">08:00 AM</option>
                            <option value="09:00 AM">09:00 AM</option>
                            <option value="10:00 AM">10:00 AM</option>
                            <option value="11:00 AM">11:00 AM</option>
                            <option value="02:00 PM">02:00 PM</option>
                            <option value="04:00 PM">04:00 PM</option>
                            <option value="05:00 PM">05:00 PM</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-black tracking-widest text-slate-500 uppercase mb-2 ml-1">Reason for Visit</label>
                        <input name="reason" type="text" placeholder="e.g. Routine Checkup, Back Pain" required className="w-full bg-white border border-slate-200 rounded-2xl px-5 py-4 focus:outline-none focus:border-blue-500 font-bold text-slate-800" />
                      </div>
                      <button type="submit" disabled={bookingStatus === 'success'} className="w-full bg-slate-900 hover:bg-emerald-600 text-white transition-colors font-black uppercase tracking-widest text-sm py-4 rounded-2xl shadow-xl shadow-slate-900/10 disabled:opacity-50">
                        Confirm Booking
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'telemed' && (
              <div className="flex flex-col items-center justify-center py-24 bg-slate-900 rounded-[3rem] shadow-2xl px-4 relative overflow-hidden">
                 <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[url('https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80')] bg-cover mix-blend-overlay"></div>
                 
                 {telemedStatus === 'idle' && (
                   <div className="relative z-10 flex flex-col items-center">
                     <div className="h-28 w-28 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mb-8 border border-emerald-500/30 animate-pulse">
                        <Video className="h-12 w-12" />
                     </div>
                     <h3 className="text-4xl font-black text-white mb-4 text-center">Interactive Telemedicine</h3>
                     <p className="text-slate-400 font-medium mb-10 max-w-lg text-center leading-relaxed text-lg">
                       Begin your secure, high-definition video consultation with your practitioner.
                     </p>
                     <button onClick={() => setTelemedStatus('waiting')} className="bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-black tracking-widest text-sm uppercase px-12 py-5 rounded-full transition-all shadow-xl shadow-emerald-500/20">
                       Enter Waiting Room
                     </button>
                   </div>
                 )}

                 {telemedStatus === 'waiting' && (
                   <div className="relative z-10 flex flex-col items-center">
                     <div className="h-24 w-24 border-4 border-slate-700 border-t-emerald-500 rounded-full animate-spin mb-8"></div>
                     <h3 className="text-3xl font-black text-white mb-4 text-center">Waiting for Doctor...</h3>
                     <p className="text-slate-400 font-medium mb-8 max-w-lg text-center text-lg">
                       Please ensure your camera and microphone are allowed. The doctor will admit you shortly.
                     </p>
                     <button onClick={() => setTelemedStatus('connected')} className="bg-white/10 hover:bg-white/20 text-white font-bold tracking-widest text-[10px] uppercase px-6 py-3 rounded-full transition-all border border-white/20">
                       Simulate Connect
                     </button>
                   </div>
                 )}

                 {telemedStatus === 'connected' && (
                   <div className="relative z-10 w-full max-w-4xl h-[60vh] bg-black rounded-3xl overflow-hidden border border-slate-700">
                     <div className="absolute top-4 left-4 bg-rose-500 px-3 py-1 text-[10px] uppercase font-black text-white rounded flex items-center gap-2 tracking-widest z-20">
                       <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span> Live
                     </div>
                     <img src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1200&auto=format&fit=crop" alt="Doctor Video" className="w-full h-full object-cover" />
                     {/* Self view pip */}
                     <div className="absolute bottom-6 right-6 w-48 h-64 bg-slate-800 rounded-2xl border-2 border-slate-600 overflow-hidden shadow-2xl z-20">
                        <div className="w-full h-full flex items-center justify-center text-slate-500 bg-slate-900">Camera Active</div>
                     </div>
                     <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 z-20 bg-slate-900/80 backdrop-blur-md px-6 py-3 rounded-full border border-slate-700">
                        <button className="h-12 w-12 rounded-full bg-slate-700 hover:bg-slate-600 flex items-center justify-center text-white"><Activity className="h-5 w-5"/></button>
                        <button onClick={() => setTelemedStatus('idle')} className="px-8 h-12 rounded-full bg-rose-600 hover:bg-rose-500 flex items-center justify-center text-white font-black uppercase text-xs tracking-widest">End Call</button>
                     </div>
                   </div>
                 )}
              </div>
            )}

            {activeTab === 'vault' && (
              <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-slate-200">
                <h2 className="text-3xl font-black text-slate-900 mb-8">Medical Vault</h2>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Lab Reports */}
                  <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100">
                    <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-2">
                       <FileText className="h-6 w-6 text-blue-500" /> Lab Reports
                    </h3>
                    <div className="space-y-4">
                      {LAB_REPORTS.map(report => (
                        <div key={report.id} className="bg-white p-5 rounded-2xl border border-slate-200 flex justify-between items-center group">
                          <div>
                            <div className="font-bold text-slate-900 mb-1">{report.title}</div>
                            <div className="text-[11px] font-black uppercase tracking-widest text-slate-400">{report.date}</div>
                          </div>
                          <button onClick={() => downloadPDF('Report', report)} className="h-10 w-10 flex items-center justify-center rounded-xl bg-slate-50 text-slate-500 hover:bg-blue-600 hover:text-white transition-all shadow-sm">
                            <Download className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Prescriptions */}
                  <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100">
                    <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-2">
                       <FileBadge2 className="h-6 w-6 text-emerald-500" /> E-Prescriptions
                    </h3>
                    <div className="space-y-4">
                      {PRESCRIPTIONS.map(rx => (
                        <div key={rx.id} className="bg-white p-5 rounded-2xl border border-slate-200 flex justify-between items-center group">
                          <div>
                            <div className="font-bold text-slate-900 mb-1">{rx.doctor}</div>
                            <div className="text-[11px] font-black uppercase tracking-widest text-slate-400">{rx.date}</div>
                          </div>
                          <button onClick={() => downloadPDF('Prescription', rx)} className="h-10 w-10 flex items-center justify-center rounded-xl bg-slate-50 text-slate-500 hover:bg-emerald-600 hover:text-white transition-all shadow-sm">
                            <Download className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'hospitals' && (
              <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-slate-200">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                  <div>
                    <h2 className="text-3xl font-black text-slate-900 mb-2">Hospital Search Directory</h2>
                    <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Find Nearest Care Centers & Specialists</p>
                  </div>
                  <button 
                    onClick={fetchNearbyHospitals}
                    className="bg-blue-50 hover:bg-blue-100 text-blue-700 px-6 py-3 border-2 border-blue-200 rounded-2xl font-black tracking-wide text-sm flex items-center gap-2 transition-colors"
                  >
                    <MapIcon className="h-5 w-5" /> Use My Location
                  </button>
                </div>

                {/* Filters */}
                <div className="flex flex-col md:flex-row gap-4 mb-8 p-4 bg-slate-50 rounded-2xl border border-slate-200">
                  <div className="flex-1 relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <input 
                      type="text" 
                      placeholder="Search by specialty, hospital name, or state..." 
                      value={searchHopsitalQuery}
                      onChange={(e) => setSearchHopsitalQuery(e.target.value)}
                      list="state-suggestions"
                      className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 font-bold text-slate-700"
                    />
                    <datalist id="state-suggestions">
                       {/* Add the full states list dynamically from available arrays if exported, otherwise manual standard ones */}
                       <option value="Karnataka" />
                       <option value="Maharashtra" />
                       <option value="Delhi" />
                       <option value="Tamil Nadu" />
                       <option value="Telangana" />
                       <option value="Kerala" />
                       <option value="Gujarat" />
                       <option value="Cardiology" />
                       <option value="Neurology" />
                       <option value="Orthopedics" />
                    </datalist>
                  </div>
                  <div className="w-full md:w-64">
                    <select 
                      value={searchHospitalCity}
                      onChange={(e) => setSearchHospitalCity(e.target.value)}
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 font-bold text-slate-700 appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%231e293b%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-[length:12px_12px] bg-no-repeat bg-[position:right_1rem_center]"
                    >
                       <option value="">All Cities</option>
                       {/* Dynamically create options for cities */}
                       <option value="Bangalore">Bangalore</option>
                       <option value="Chennai">Chennai</option>
                       <option value="Delhi">Delhi</option>
                       <option value="Hyderabad">Hyderabad</option>
                       <option value="Mumbai">Mumbai</option>
                       <option value="Kochi">Kochi</option>
                       <option value="Ahmedabad">Ahmedabad</option>
                       <option value="Kolkata">Kolkata</option>
                    </select>
                  </div>
                  <button 
                    onClick={handleFilterHospitals}
                    className="bg-slate-900 text-white font-bold px-8 py-3 rounded-xl hover:bg-slate-800 transition-colors whitespace-nowrap"
                  >
                    Find Hospitals
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {hospitals.length === 0 ? (
                    <div className="col-span-2 text-center py-10 font-bold text-slate-500 bg-slate-50 rounded-2xl border border-slate-200">No hospitals found matching your criteria.</div>
                  ) : (
                    hospitals.map(hospital => (
                      <div key={hospital.id} className="border border-slate-200 rounded-3xl p-6 hover:shadow-xl hover:border-emerald-300 transition-all bg-white group flex flex-col">
                         <div className="flex justify-between items-start mb-4">
                           <div className="bg-emerald-50 text-emerald-600 p-3 rounded-xl group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                             <Building2 className="h-6 w-6" />
                           </div>
                           <div className="flex items-center gap-1 bg-amber-50 text-amber-600 font-black text-sm px-3 py-1 rounded-full border border-amber-200">
                             <Star className="h-4 w-4 fill-current" /> {hospital.rating}
                           </div>
                         </div>
                         <h3 className="text-2xl font-black text-slate-900 mb-2 leading-tight">{hospital.name}</h3>
                         <p className="text-slate-500 font-semibold text-sm mb-4 flex-1">{hospital.address}</p>
                         
                         <div className="mb-6 flex flex-wrap gap-2">
                           {hospital.specialties.slice(0,3).map(specialty => (
                             <span key={specialty} className="bg-slate-100 text-slate-700 text-xs font-bold px-3 py-1.5 rounded-lg border border-slate-200">
                               {specialty}
                             </span>
                           ))}
                           {hospital.specialties.length > 3 && (
                             <span className="bg-slate-100 text-slate-700 text-xs font-bold px-3 py-1.5 rounded-lg border border-slate-200">
                               +{hospital.specialties.length - 3}
                             </span>
                           )}
                         </div>

                         <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                           <button className="flex-1 bg-slate-900 text-white font-bold py-3 rounded-xl hover:bg-emerald-600 transition-colors shadow-md text-sm cursor-pointer" onClick={() => { setActiveTab('schedule'); setBookingCity(hospital.city); window.scrollTo({top: 0, behavior: 'smooth'}); }}>
                             Book Clinic Visit
                           </button>
                           <a href={`tel:${hospital.contact}`} className="h-11 w-11 bg-slate-100 flex justify-center items-center rounded-xl text-slate-600 hover:bg-slate-200 transition-colors" title="Call Hospital">
                             <Phone className="h-5 w-5" />
                           </a>
                         </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {activeTab === 'explore' && (
              <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-slate-200">
                <div className="flex items-center gap-4 mb-2">
                   <div className="bg-emerald-50 text-emerald-600 p-2.5 rounded-xl border border-emerald-100">
                      <Activity className="h-6 w-6" />
                   </div>
                   <h2 className="text-3xl font-black text-slate-900">Your Health Insights</h2>
                </div>
                <p className="text-slate-500 font-medium tracking-wide mb-8">Personalized analysis of your medical records and routines.</p>

                {/* Overview Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                  <div className="bg-rose-50 border border-rose-100 p-6 rounded-3xl hover:shadow-lg transition-all hover:-translate-y-1">
                    <div className="flex items-center gap-3 mb-3">
                      <Activity className="h-5 w-5 text-rose-500" />
                      <h4 className="font-bold text-rose-900">Blood Pressure</h4>
                    </div>
                    <p className="text-sm text-rose-800 font-medium leading-relaxed">
                      Your BP has been slightly elevated recently (135/85). Consider reducing salt in your meals and stay hydrated. A great start!
                    </p>
                  </div>
                  <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-3xl hover:shadow-lg transition-all hover:-translate-y-1">
                    <div className="flex items-center gap-3 mb-3">
                       <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                       <h4 className="font-bold text-emerald-900">Cholesterol</h4>
                    </div>
                    <p className="text-sm text-emerald-800 font-medium leading-relaxed">
                      Great news! Your LDL levels have dropped to your target zone. Keep up the regular walking routine.
                    </p>
                  </div>
                  <div className="bg-blue-50 border border-blue-100 p-6 rounded-3xl hover:shadow-lg transition-all hover:-translate-y-1">
                    <div className="flex items-center gap-3 mb-3">
                       <Pill className="h-5 w-5 text-blue-500" />
                       <h4 className="font-bold text-blue-900">Medication Routine</h4>
                    </div>
                    <p className="text-sm text-blue-800 font-medium leading-relaxed">
                       You are tracking wonderfully with your meds this week (95% adherence). Consistency is the secret!
                    </p>
                  </div>
                </div>
                
                {/* Visual Trends Segment */}
                <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 mb-8">
                   <h3 className="text-xl font-black text-slate-900 mb-6">Recent Trends</h3>
                   <div className="h-48 w-full bg-slate-200/50 rounded-2xl border border-slate-200 overflow-hidden relative flex items-end px-10 pb-8 pt-10 gap-x-8">
                       <div className="absolute top-4 left-6 text-xs font-bold text-slate-400 uppercase tracking-widest">Weight Journey</div>
                       {/* Mock Bar Chart */}
                       {[82, 81.5, 80.2, 79, 78.5, 78].map((w, idx) => (
                          <div key={idx} className="flex-1 rounded-t-lg bg-emerald-400 relative group transition-all hover:bg-emerald-500" style={{ height: `${(w/85)*100}%` }}>
                             <div className="absolute -top-7 left-1/2 -translate-x-1/2 text-xs font-black text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity bg-white px-2 py-1 flex rounded shadow-md">{w}kg</div>
                             <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-bold text-slate-400">Month {idx+1}</div>
                          </div>
                       ))}
                   </div>
                </div>

                <div className="flex bg-amber-50 border border-amber-200 p-6 rounded-3xl items-start gap-4">
                  <AlertCircle className="h-6 w-6 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-amber-900 font-bold mb-1">Seasonal Alert</h4>
                    <p className="text-amber-700 text-sm font-medium">Pollen levels are very high in your area this week. Be sure to carry your prescribed inhaler and try to limit outdoor exercises in the afternoons.</p>
                  </div>
                </div>
              </div>
            )}
        </div>
      </main>

      {/* Mobile App Like Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl border-t border-slate-200 pb-safe shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
         <div className="max-w-3xl mx-auto px-4 py-3 flex justify-evenly items-center gap-2 overflow-x-auto hide-scrollbar">
            {[
              { id: 'reminders', icon: Pill, label: t.medications || "Medications" },
              { id: 'schedule', icon: CalendarIcon, label: t.appointments || "Appointments" },
              { id: 'vault', icon: FileText, label: t.vault || "Vault" },
              { id: 'telemed', icon: Video, label: t.telemed || "Telemed" },
              { id: 'explore', icon: Activity, label: t.explore || "Explore" }
            ].map(tab => (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={cn(
                  "flex flex-col items-center justify-center flex-1 py-2 px-1 rounded-2xl transition-all min-w-[70px]",
                  activeTab === tab.id 
                    ? "bg-slate-900 text-white shadow-lg shadow-slate-900/20 -translate-y-2" 
                    : "text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                )}
              >
                <tab.icon className={cn("h-6 w-6 mb-1.5", activeTab === tab.id ? "text-emerald-400" : "")} />
                <span className={cn("text-[10px] font-black uppercase tracking-wider text-center line-clamp-1", activeTab === tab.id ? "text-white" : "")}>{tab.label}</span>
              </button>
            ))}
         </div>
      </div>
    </div>
  );
}
