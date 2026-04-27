export const LAB_REPORTS = [
  { id: 'LR-001', title: 'Complete Blood Count (CBC)', date: '2026-04-12', detail: 'Hemoglobin: 14.2 g/dL\nWBC: 6.5 k/uL\nPlatelets: 250 k/uL\nResult: Normal' },
  { id: 'LR-002', title: 'Lipid Profile', date: '2026-03-28', detail: 'Total Cholesterol: 180 mg/dL\nLDL: 100 mg/dL\nHDL: 55 mg/dL\nTriglycerides: 120 mg/dL\nResult: Healthy' },
  { id: 'LR-003', title: 'Liver Function Test', date: '2026-02-15', detail: 'ALT: 25 U/L\nAST: 22 U/L\nALP: 80 U/L\nBilirubin: 0.8 mg/dL\nResult: Normal Liver Function' }
];

export const PRESCRIPTIONS = [
  { id: 'RX-101', doctor: 'Dr. Sarah Smith', date: '2026-04-15', meds: '1. Lisinopril 10mg - 1x per day (Morning)\n2. Atorvastatin 20mg - 1x per day (Evening)', notes: 'Take with food. Monitor blood pressure weekly.' },
  { id: 'RX-102', doctor: 'Dr. Ramesh Kumar', date: '2026-03-10', meds: '1. Amoxicillin 500mg - 3x per day for 7 days', notes: 'Complete the full course of antibiotics.' }
];

export const ICU_PATIENTS = [
  { id: 'ICU-B1', name: 'Michael Chang', condition: 'Severe Myocardial Infarction', status: 'Critical', hr: 110, bp: '85/55', spO2: '92%' },
  { id: 'ICU-B2', name: 'Anita Verma', condition: 'Acute Respiratory Distress', status: 'Unstable', hr: 130, bp: '140/90', spO2: '88%' },
  { id: 'ICU-B3', name: 'Robert King', condition: 'Post-Trauma Hemorrhage', status: 'Stable', hr: 85, bp: '110/70', spO2: '98%' }
];

export const APPOINTMENTS = [
  { id: 'A1', patient: 'Santosh Kumar', date: '2026-04-24', time: '10:00 AM', status: 'Pending', type: 'Routine Checkup', doctor: 'Dr. V. Patel' },
  { id: 'A2', patient: 'Jane Doe', date: '2026-04-24', time: '11:30 AM', status: 'Approved', type: 'Follow-up', doctor: 'Dr. A. Sharma' },
  { id: 'A3', patient: 'Rahul Sharma', date: '2026-04-25', time: '02:00 PM', status: 'Pending', type: 'Consultation', doctor: 'Dr. K. Smith' }
];

export const HOSPITALS_NETWORK = [
  { state: 'Tamil Nadu', cities: ['Chennai', 'Karaikudi', 'Madurai', 'Karur', 'Trichy'], clinics: ['Greams Road', 'Vanagaram', 'Teynampet', 'OMR', 'Tondiarpet', 'Kotturpuram', 'Children\'s Hospital', 'Women\'s Hospital'] },
  { state: 'Karnataka', cities: ['Bangalore', 'Mysore'], clinics: ['Bannerghatta Road', 'Electronic City', 'HSR Layout', 'Jayanagar', 'Seshadripuram'] },
  { state: 'Telangana', cities: ['Hyderabad', 'Karimnagar', 'Warangal', 'Secunderabad', 'Miryalaguda'], clinics: ['DRDO', 'Financial District', 'Hyderguda', 'Jubilee Hills'] },
  { state: 'Delhi', cities: ['New Delhi', 'Delhi NCR'], clinics: ['Indraprastha', 'Noida', 'Athena defence colony'] },
  { state: 'West Bengal', cities: ['Kolkata'], clinics: ['EM Bypass', 'Narendrapur'] },
  { state: 'Maharashtra', cities: ['Mumbai', 'Pune', 'Nashik'], clinics: ['Navi Mumbai', 'Worli'] }
];

export const STATES = HOSPITALS_NETWORK.map(h => h.state);

export const SPECIALTY_GROUPS = [
  {
    name: 'General & Primary Care',
    specialties: ['General Physician', 'Family Medicine Doctor', 'Internal Medicine', 'Pediatrician', 'Geriatrician']
  },
  {
    name: 'Diagnostics & Lab-Based',
    specialties: ['Radiologist', 'Pathologist', 'Nuclear Medicine Specialist', 'Clinical Pharmacologist', 'Geneticist']
  },
  {
    name: 'Medical Specialties (Non-Surgical)',
    specialties: ['Cardiologist', 'Dermatologist', 'Neurologist', 'Endocrinologist', 'Gastroenterologist', 'Pulmonologist', 'Nephrologist', 'Oncologist', 'Hematologist', 'Rheumatologist', 'Allergist/Immunologist', 'Infectious Disease Specialist', 'Sleep Medicine Specialist', 'Preventive Medicine Specialist']
  },
  {
    name: 'Surgical Specialties',
    specialties: ['General Surgeon', 'Orthopedic Surgeon', 'Neurosurgeon', 'Cardiothoracic Surgeon', 'Vascular Surgeon', 'Plastic Surgeon', 'Pediatric Surgeon', 'Gynecologist', 'Obstetrician', 'Ophthalmologist', 'ENT Specialist (Otolaryngologist)', 'Urologist']
  },
  {
    name: 'Mental Health & Behavioral Care',
    specialties: ['Psychiatrist', 'Psychologist']
  },
  {
    name: 'Emergency & Critical Care',
    specialties: ['Emergency Medicine Specialist', 'Critical Care Specialist', 'Anesthesiologist']
  },
  {
    name: 'Therapy & Rehabilitation',
    specialties: ['Physiotherapist', 'Occupational Therapist', 'Speech Therapist', 'Rehabilitation Specialist (Physiatrist)', 'Chiropractor']
  },
  {
    name: 'Lifestyle & Support Care',
    specialties: ['Dietitian/Nutritionist', 'Sports Medicine Specialist', 'Pain Management Specialist', 'Palliative Care Specialist', 'Public Health Specialist']
  }
];

export const HOSPITALS_DATA = [
  {
    id: 'H1',
    name: 'Apollo Hospital Greams Road',
    address: 'Greams Road, Chennai, Tamil Nadu',
    rating: 4.8,
    contact: '+91-44-2829-0200',
    lat: 13.0630,
    lng: 80.2536,
    specialties: ['Cardiology', 'Neurology', 'Orthopedics', 'Oncology'],
    city: 'Chennai'
  },
  {
    id: 'H2',
    name: 'Fortis Hospital Bannerghatta',
    address: 'Bannerghatta Road, Bangalore, Karnataka',
    rating: 4.6,
    contact: '+91-80-6621-4444',
    lat: 12.8946,
    lng: 77.5979,
    specialties: ['General Surgery', 'Urology', 'Gastroenterology'],
    city: 'Bangalore'
  },
  {
    id: 'H3',
    name: 'Max Super Speciality Hospital',
    address: 'Saket, New Delhi',
    rating: 4.7,
    contact: '+91-11-2651-5050',
    lat: 28.5273,
    lng: 77.2089,
    specialties: ['Cardiology', 'Neurology', 'Pediatrics', 'Psychiatry'],
    city: 'Delhi'
  },
  {
    id: 'H4',
    name: 'AIG Hospitals',
    address: 'Gachibowli, Hyderabad, Telangana',
    rating: 4.9,
    contact: '+91-40-4244-4222',
    lat: 17.4435,
    lng: 78.3587,
    specialties: ['Gastroenterology', 'Hepatology', 'Emergency Medicine'],
    city: 'Hyderabad'
  }
];

export const SPECIALTIES = [
  'Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics', 'Oncology', 
  'Endocrinology', 'Gastroenterology', 'Pulmonology', 'Nephrology', 'Urology', 
  'Dermatology', 'Psychiatry', 'Rheumatology', 'Hematology', 'Ophthalmology', 
  'ENT', 'Gynecology', 'Radiology', 'Anesthesiology', 'Pathology'
];

const CITIES = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Kolkata', 'Pune', 'Ahmedabad', 'Jaipur', 'Surat', 'Lucknow', 'Kanpur', 'Nagpur', 'Indore', 'Bhopal'];
const ADJECTIVES = ['Care', 'SuperSpecialty', 'General', 'Institute', 'Memorial', 'Global', 'Prime', 'Apex', 'City', 'Unity'];

export const EXTENDED_HOSPITALS = Array.from({length: 150}).map((_, i) => ({
  id: `HOSP-${i}`,
  name: `MedSync ${ADJECTIVES[i % ADJECTIVES.length]} Hospital ${i + 1}`,
  city: CITIES[i % CITIES.length],
  rating: (4 + (i % 10) / 10).toFixed(1),
  beds: 100 + (Math.floor(Math.random() * 400)),
  specialties: [SPECIALTIES[i % 20], SPECIALTIES[(i + 3) % 20], SPECIALTIES[(i + 7) % 20]],
  about: `A state-of-the-art facility located in the heart of ${CITIES[i % CITIES.length]}, offering world-class infrastructure, critical care units, and a renowned roster of expert surgeons. Specializes in advanced diagnostics and minimally invasive procedures.`
}));

const LAST_NAMES = ['Smith', 'Patel', 'Sharma', 'Reddy', 'Khan', 'Gupta', 'Kumar', 'Singh', 'Das', 'Bose', 'Verma', 'Roy', 'Joshi', 'Chopra', 'Menon', 'Iyer', 'Nair'];
const INITIALS = ['A.', 'V.', 'K.', 'R.', 'S.', 'M.', 'N.', 'P.', 'D.', 'T.'];

export const EXTENDED_DOCTORS = Array.from({length: 1500}).map((_, i) => ({
  id: `DOC-${i}`,
  name: `Dr. ${INITIALS[i % INITIALS.length]} ${LAST_NAMES[i % LAST_NAMES.length]}`,
  spec: SPECIALTIES[i % SPECIALTIES.length],
  exp: `${5 + Math.floor(i % 25)} Yrs`,
  hospital: EXTENDED_HOSPITALS[i % 150].name,
  city: CITIES[Math.floor(i / SPECIALTIES.length) % CITIES.length], // Guarantee spread across cities
  fee: 500 + ((i % 5) * 200),
  available: i % 10 !== 0,
  nextSlot: `${10 + (i % 6)}:00 AM`,
  about: `A highly experienced ${SPECIALTIES[i % SPECIALTIES.length]} specialist with over ${5 + Math.floor(i % 25)} years of clinical practice.`
}));

// Base mock doctors for existing dependencies
export const DOCTORS = EXTENDED_DOCTORS.slice(0, 10);

export const RICH_DISEASES = [
  { name: 'Hypertension', desc: 'High blood pressure, often symptomless but leading to severe complications.', symptoms: ['Headaches', 'Shortness of breath', 'Nosebleeds', 'Dizziness'], causes: ['High sodium diet', 'Stress', 'Genetics', 'Lack of physical activity'], treatments: ['ACE inhibitors', 'Beta-blockers', 'Diet changes (DASH diet)', 'Regular aerobic exercise'] },
  { name: 'Type 2 Diabetes', desc: 'Chronic condition affecting the way the body processes blood sugar (glucose).', symptoms: ['Increased thirst', 'Frequent urination', 'Fatigue', 'Blurred vision'], causes: ['Insulin resistance', 'Obesity', 'Genetics'], treatments: ['Metformin', 'Insulin therapy', 'Carb monitoring', 'Weight loss'] },
  { name: 'Asthma', desc: 'A condition in which your airways narrow and swell and may produce extra mucus.', symptoms: ['Wheezing', 'Chest tightness', 'Shortness of breath', 'Coughing'], causes: ['Allergens (pollen, dust)', 'Respiratory infections', 'Cold air', 'Stress'], treatments: ['Inhaled corticosteroids', 'Short-acting beta agonists (Albuterol)', 'Breathing exercises'] },
  { name: 'Coronary Artery Disease', desc: 'Damage or disease in the heart\'s major blood vessels.', symptoms: ['Chest pain (Angina)', 'Shortness of breath', 'Heart attack', 'Fatigue'], causes: ['Atherosclerosis', 'Smoking', 'High cholesterol', 'High BP'], treatments: ['Statins', 'Aspirin', 'Angioplasty', 'Coronary bypass surgery'] },
  { name: 'Osteoarthritis', desc: 'The most common form of arthritis, causing cartilage breakdown.', symptoms: ['Joint pain', 'Stiffness', 'Loss of flexibility', 'Bone spurs'], causes: ['Aging', 'Joint injury', 'Obesity', 'Genetics'], treatments: ['Pain relievers (NSAIDs)', 'Physical therapy', 'Cortisone injections', 'Joint replacement'] },
  { name: 'Migraine', desc: 'A neurological condition causing intense, debilitating headaches.', symptoms: ['Throbbing pain on one side', 'Sensitivity to light/sound', 'Nausea/Vomiting', 'Aura'], causes: ['Hormonal changes', 'Stress', 'Certain foods', 'Changes in sleep'], treatments: ['Triptans', 'Pain relievers', 'Preventive meds (Beta-blockers)', 'Rest in a dark room'] },
  { name: 'Gastroesophageal Reflux Disease (GERD)', desc: 'A digestive disorder that affects the lower esophageal sphincter.', symptoms: ['Heartburn', 'Regurgitation', 'Chest pain', 'Difficulty swallowing'], causes: ['Obesity', 'Hiatal hernia', 'Pregnancy', 'Delayed stomach emptying'], treatments: ['Antacids', 'H2 blockers', 'Proton pump inhibitors (PPIs)', 'Dietary changes'] },
  { name: 'Hypothyroidism', desc: 'A condition in which the thyroid gland doesn\'t produce enough certain crucial hormones.', symptoms: ['Fatigue', 'Increased sensitivity to cold', 'Constipation', 'Dry skin', 'Weight gain'], causes: ['Hashimoto\'s disease', 'Thyroid surgery', 'Radiation therapy', 'Medications'], treatments: ['Levothyroxine (synthetic thyroid hormone)', 'Regular monitoring of TSH levels'] },
  { name: 'Chronic Kidney Disease (CKD)', desc: 'Long-standing disease of the kidneys leading to renal failure.', symptoms: ['Nausea', 'Loss of appetite', 'Fatigue', 'Sleep problems', 'Swelling of feet/ankles'], causes: ['Type 1 or 2 diabetes', 'High blood pressure', 'Polycystic kidney disease'], treatments: ['Blood pressure medications', 'Cholesterol medications', 'Dietary changes (lower protein/salt)', 'Dialysis (in advanced stages)'] },
  { name: 'Pneumonia', desc: 'Infection that inflames air sacs in one or both lungs, which may fill with fluid.', symptoms: ['Cough with phlegm', 'Fever, sweating and shaking chills', 'Shortness of breath', 'Chest pain'], causes: ['Bacteria (Streptococcus pneumoniae)', 'Viruses (flu, COVID-19)', 'Fungi'], treatments: ['Antibiotics (for bacterial)', 'Cough medicine', 'Fever reducers/pain relievers', 'Rest and hydration'] },
  { name: 'Tuberculosis (TB)', desc: 'A potentially serious infectious bacterial disease that mainly affects the lungs.', symptoms: ['Cough lasting 3+ weeks', 'Chest pain', 'Coughing up blood', 'Fatigue', 'Night sweats'], causes: ['Mycobacterium tuberculosis bacteria', 'Spread through air (coughing/sneezing)'], treatments: ['Long-course antibiotics (Isoniazid, Rifampin)', 'Directly observed therapy (DOT)'] },
  { name: 'Alzheimer\'s Disease', desc: 'A progressive neurologic disorder that causes the brain to shrink and brain cells to die.', symptoms: ['Memory loss', 'Difficulty thinking and reasoning', 'Making judgments and decisions', 'Changes in personality'], causes: ['Age', 'Genetics (Apolipoprotein E gene)', 'Head trauma', 'Heart-head connection'], treatments: ['Cholinesterase inhibitors', 'Memantine', 'Creating a safe environment', 'Exercise and nutrition'] },
  { name: 'Parkinson\'s Disease', desc: 'A progressive nervous system disorder that affects movement.', symptoms: ['Tremor (in hands/fingers)', 'Slowed movement (bradykinesia)', 'Rigid muscles', 'Impaired posture'], causes: ['Genes', 'Environmental triggers', 'Presence of Lewy bodies'], treatments: ['Carbidopa-levodopa', 'Dopamine agonists', 'MAO B inhibitors', 'Deep brain stimulation (DBS)'] },
  { name: 'Cirrhosis', desc: 'Late stage of scarring (fibrosis) of the liver caused by many forms of liver diseases.', symptoms: ['Fatigue', 'Easily bleeding/bruising', 'Loss of appetite', 'Jaundice (yellow skin/eyes)', 'Fluid accumulation (ascites)'], causes: ['Chronic alcohol abuse', 'Chronic viral hepatitis (B, C, D)', 'Fat accumulation in the liver'], treatments: ['Alcohol cessation', 'Weight loss', 'Medications for hepatitis', 'Liver transplant surgery'] },
  { name: 'Psoriasis', desc: 'A skin disease that causes a rash with itchy, scaly patches, most commonly on the knees, elbows, trunk and scalp.', symptoms: ['Red patches of skin covered with thick, silvery scales', 'Dry, cracked skin', 'Itching, burning or soreness'], causes: ['Immune system problem', 'Genetics', 'Triggers (stress, cold, infections)'], treatments: ['Topical corticosteroids', 'Vitamin D analogues', 'Light therapy (phototherapy)', 'Oral or injected systemic medications'] },
  { name: ' rheumatoid Arthritis (RA)', desc: 'A chronic inflammatory disorder that can affect more than just your joints.', symptoms: ['Tender, warm, swollen joints', 'Joint stiffness that is usually worse in the mornings', 'Fatigue, fever and loss of appetite'], causes: ['Autoimmune response', 'Genetics/Environment interaction'], treatments: ['NSAIDs', 'Corticosteroids', 'Disease-modifying antirheumatic drugs (DMARDs)', 'Biologic agents'] },
  { name: 'Anemia', desc: 'A condition in which you lack enough healthy red blood cells to carry adequate oxygen to your body\'s tissues.', symptoms: ['Fatigue', 'Weakness', 'Pale or yellowish skin', 'Irregular heartbeats', 'Shortness of breath'], causes: ['Iron deficiency', 'Vitamin deficiency', 'Inflammation', 'Bone marrow diseases'], treatments: ['Iron supplements', 'Vitamin B-12 shots', 'Blood transfusions', 'Erythropoietin injections'] },
  { name: 'Glaucoma', desc: 'A group of eye conditions that damage the optic nerve, often due to abnormally high pressure in your eye.', symptoms: ['Blind spots in peripheral/central vision', 'Tunnel vision (advanced)', 'Severe headache/Eye pain (acute)'], causes: ['Elevated internal eye pressure', 'Genetics', 'Age', 'Certain medical conditions (diabetes)'], treatments: ['Prescription eyedrops', 'Oral medications', 'Laser therapy', 'Microinvasive glaucoma surgery (MIGS)'] },
  { name: 'Endometriosis', desc: 'An often painful disorder in which tissue similar to the tissue that normally lines the inside of your uterus grows outside your uterus.', symptoms: ['Painful periods (dysmenorrhea)', 'Pain with intercourse', 'Pain with bowel movements', 'Excessive bleeding', 'Infertility'], causes: ['Retrograde menstruation', 'Transformation of peritoneal cells', 'Immune system disorders'], treatments: ['Pain medications (NSAIDs)', 'Hormone therapy (contraceptives)', 'Conservative surgery', 'Hysterectomy (severe cases)'] },
  { name: 'Multiple Sclerosis (MS)', desc: 'A potentially disabling disease of the brain and spinal cord (central nervous system).', symptoms: ['Numbness or weakness in limbs', 'Electric-shock sensations with neck movements', 'Tremor', 'Vision problems'], causes: ['Autoimmune disease (attacks myelin)', 'Genetics', 'Environmental factors (low Vitamin D)'], treatments: ['Corticosteroids', 'Plasma exchange', 'Ocrelizumab (Ocrevus)', 'Physical therapy'] },
];
