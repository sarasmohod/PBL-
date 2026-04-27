import React, { createContext, useState, useContext, ReactNode } from 'react';

type Language = 'EN' | 'HI' | 'TA' | 'TE';

type Translations = {
  [key in Language]: {
    heroTitle: string;
    bookAppt: string;
    findDoctors: string;
    findHospital: string;
    medicalServices: string;
    healthLibrary: string;
    discover: string;
    patientLogin: string;
    emergency: string;
    exploreLocations: string;
    state: string;
    city: string;
    welcomePatient: string;
    medications: string;
    appointments: string;
    vault: string;
    telemed: string;
    explore: string;
    logout: string;
    settings: string;
    loginAdmin: string;
    loginDoctor: string;
  };
};

const translations: Translations = {
  EN: {
    heroTitle: "Healthcare that never sleeps.",
    bookAppt: "Book Appointment",
    findDoctors: "Find Doctors",
    findHospital: "Find Hospital",
    medicalServices: "Medical Services",
    healthLibrary: "Health Library",
    discover: "Discover MedSync",
    patientLogin: "Patient Login",
    emergency: "Emergency",
    exploreLocations: "Explore All Locations",
    state: "State",
    city: "City",
    welcomePatient: "Welcome back",
    medications: "Medications",
    appointments: "Appointments",
    vault: "Medical Vault",
    telemed: "Telemedicine",
    explore: "Health Insights",
    logout: "Logout",
    settings: "Settings",
    loginAdmin: "Admin Gateway",
    loginDoctor: "Doctor Portal"
  },
  HI: {
    heroTitle: "स्वास्थ्य सेवा जो कभी नहीं सोती।",
    bookAppt: "अपॉइंटमेंट बुक करें",
    findDoctors: "डॉक्टर खोजें",
    findHospital: "अस्पताल खोजें",
    medicalServices: "चिकित्सा सेवाएँ",
    healthLibrary: "स्वास्थ्य पुस्तकालय",
    discover: "MedSync डिस्कवर करें",
    patientLogin: "मरीज लॉगिन",
    emergency: "आपातकाल",
    exploreLocations: "सभी स्थान खोजें",
    state: "राज्य",
    city: "शहर",
    welcomePatient: "वापसी पर स्वागत है",
    medications: "दवाएं",
    appointments: "अपॉइंटमेंट",
    vault: "मेडिकल वॉल्ट",
    telemed: "टेलीमेडिसिन",
    explore: "स्वास्थ्य अंतर्दृष्टि",
    logout: "लॉगआउट",
    settings: "सेटिंग्स",
    loginAdmin: "एडमिन गेटवे",
    loginDoctor: "डॉक्टर पोर्टल"
  },
  TA: {
    heroTitle: "ஒருபோதும் ஓய்வெடுக்காத மருத்துவம்.",
    bookAppt: "முன்பதிவு செய்",
    findDoctors: "மருத்துவர்களை தேடு",
    findHospital: "மருத்துவமனை தேடு",
    medicalServices: "மருத்துவ சேவைகள்",
    healthLibrary: "சுகாதார நூலகம்",
    discover: "MedSync-ஐ கண்டறிய",
    patientLogin: "நோயாளி நுழைய",
    emergency: "அவசரம்",
    exploreLocations: "அனைத்து இடங்களையும் ஆராய",
    state: "மாநிலம்",
    city: "நகரம்",
    welcomePatient: "மீண்டும் வருக",
    medications: "மருந்துகள்",
    appointments: "நியமனங்கள்",
    vault: "மருத்துவ பெட்டகம்",
    telemed: "தொலை மருத்துவம்",
    explore: "சுகாதார நுண்ணறிவு",
    logout: "வெளியேறு",
    settings: "அமைப்புகள்",
    loginAdmin: "நிர்வாகி கேட்வே",
    loginDoctor: "மருத்துவர் போர்டல்"
  },
  TE: {
    heroTitle: "ఎప్పుడూ విశ్రమించని ఆరోగ్య సంరక్షణ.",
    bookAppt: "అపాయింట్‌మెంట్ బుక్ చేయండి",
    findDoctors: "వైద్యులను కనుగొనండి",
    findHospital: "ఆసుపత్రిని కనుగొనండి",
    medicalServices: "వైద్య సేవలు",
    healthLibrary: "ఆరోగ్య లైబ్రరీ",
    discover: "MedSync తెలుసుకోండి",
    patientLogin: "రోగి లాగిన్",
    emergency: "అత్యవసరం",
    exploreLocations: "అన్ని ప్రదేశాలను అన్వేషించండి",
    state: "రాష్ట్రం",
    city: "నగరం",
    welcomePatient: "స్వాగతం",
    medications: "మందులు",
    appointments: "అపాయింట్‌మెంట్‌లు",
    vault: "వైద్య వాల్ట్",
    telemed: "టెలిమెడిసిన్",
    explore: "ఆరోగ్య అంతర్దృష్టులు",
    logout: "లాగ్అవుట్",
    settings: "సెట్టింగులు",
    loginAdmin: "అడ్మిన్ గేట్‌వే",
    loginDoctor: "డాక్టర్ పోర్టల్"
  }
};

interface LanguageContextProps {
  lang: Language;
  setLang: (lang: Language) => void;
  t: Translations['EN'];
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Language>('EN');

  const value = {
    lang,
    setLang,
    t: translations[lang]
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
};
