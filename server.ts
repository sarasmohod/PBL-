import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { GoogleGenAI } from '@google/genai';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini API
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

  // ----------------------------------------
  // API Routes
  // ----------------------------------------

  // ----------------------------------------
  // API Routes (Hospitals - Simulating MySQL)
  // ----------------------------------------
  
  // Simulated MySQL Database Table for Hospitals
  let sqlDbHospitals = [
    { id: 'H1', hospital_name: 'Apollo Hospital Greams Road', city: 'Chennai', state: 'Tamil Nadu', specialties: 'Cardiology, Neurology, Orthopedics, Oncology', contact: '+91-44-2829-0200', rating: 4.8, lat: 13.0630, lng: 80.2536 },
    { id: 'H2', hospital_name: 'Fortis Hospital Bannerghatta', city: 'Bangalore', state: 'Karnataka', specialties: 'General Surgery, Urology, Gastroenterology', contact: '+91-80-6621-4444', rating: 4.6, lat: 12.8946, lng: 77.5979 },
    { id: 'H3', hospital_name: 'Max Super Speciality Hospital', city: 'Delhi', state: 'Delhi', specialties: 'Cardiology, Neurology, Pediatrics, Psychiatry', contact: '+91-11-2651-5050', rating: 4.7, lat: 28.5273, lng: 77.2089 },
    { id: 'H4', hospital_name: 'AIG Hospitals', city: 'Hyderabad', state: 'Telangana', specialties: 'Gastroenterology, Hepatology, Emergency Medicine', contact: '+91-40-4244-4222', rating: 4.9, lat: 17.4435, lng: 78.3587 },
    { id: 'H5', hospital_name: 'Lilavati Hospital', city: 'Mumbai', state: 'Maharashtra', specialties: 'Gynecology, Orthopedics, Pulmonology', contact: '+91-22-2675-1000', rating: 4.8, lat: 19.0515, lng: 72.8256 },
    { id: 'H6', hospital_name: 'Christian Medical College', city: 'Kochi', state: 'Kerala', specialties: 'Cardiology, Pulmonology, Ophthalmology', contact: '+91-484-2851-234', rating: 4.9, lat: 9.9312, lng: 76.2673 },
    { id: 'H7', hospital_name: 'Zydus Hospital', city: 'Ahmedabad', state: 'Gujarat', specialties: 'Nephrology, Urology, Transplant', contact: '+91-79-6619-0201', rating: 4.7, lat: 23.0225, lng: 72.5714 },
    { id: 'H8', hospital_name: 'Apollo Gleneagles', city: 'Kolkata', state: 'West Bengal', specialties: 'Oncology, Cardiology, Gastroenterology', contact: '+91-33-2320-3040', rating: 4.6, lat: 22.5735, lng: 88.4069 },
    { id: 'H9', hospital_name: 'Jupiter Hospital', city: 'Mumbai', state: 'Maharashtra', specialties: 'General Surgery, Pediatrics, Orthopedics', contact: '+91-22-2172-5585', rating: 4.5, lat: 19.2045, lng: 72.9749 },
    { id: 'H10', hospital_name: 'Manipal Hospital', city: 'Bangalore', state: 'Karnataka', specialties: 'Oncology, Neurology, Cardiology', contact: '+91-80-2502-3282', rating: 4.7, lat: 12.9592, lng: 77.6443 }
  ];

  // 1. GET /api/hospitals/nearby (based on user location lat/lng)
  app.get('/api/hospitals/nearby', (req, res) => {
    const userLat = parseFloat(req.query.lat as string);
    const userLng = parseFloat(req.query.lng as string);
    
    if (!userLat || !userLng) {
      return res.status(400).json({ error: 'Latitude and longitude are required' });
    }

    // Sort by approximate distance (Euclidean for simulation, normally use Haversine or GIS)
    const sorted = [...sqlDbHospitals].sort((a, b) => {
       const distA = Math.sqrt(Math.pow(a.lat - userLat, 2) + Math.pow(a.lng - userLng, 2));
       const distB = Math.sqrt(Math.pow(b.lat - userLat, 2) + Math.pow(b.lng - userLng, 2));
       return distA - distB;
    });

    res.json({ status: 'success', data: sorted });
  });

  // 2. GET /api/hospitals/search (based on city or area)
  app.get('/api/hospitals/search', (req, res) => {
    const city = req.query.city as string;
    const query = req.query.query as string;
    
    let results = [...sqlDbHospitals];
    
    if (city) {
      results = results.filter(h => h.city.toLowerCase() === city.toLowerCase());
    }
    
    if (query) {
      results = results.filter(h => 
        h.hospital_name.toLowerCase().includes(query.toLowerCase()) || 
        h.specialties.toLowerCase().includes(query.toLowerCase())
      );
    }
    
    res.json({ status: 'success', data: results });
  });

  // 3. POST /api/hospitals/store (store new hospital data)
  app.post('/api/hospitals/store', (req, res) => {
    const { hospital_name, city, state, specialties, contact, rating, lat, lng } = req.body;
    
    if (!hospital_name || !city || !lat || !lng) {
      return res.status(400).json({ error: 'Missing required hospital fields' });
    }

    const newHospital = {
      id: `H${sqlDbHospitals.length + 1}`,
      hospital_name,
      city,
      state,
      specialties,
      contact,
      rating: rating || 0,
      lat,
      lng
    };

    sqlDbHospitals.push(newHospital);
    res.json({ status: 'success', message: 'Hospital stored successfully', data: newHospital });
  });

  // ----------------------------------------
  // API Routes (AI Chatbot Integration)
  // ----------------------------------------
  
  app.post('/api/chat', async (req, res) => {
    const { message, language, type } = req.body;
    
    // In a real implementation, you would:
    // 1. Pass the message to an NLP engine or LLM (e.g., Google Gemini)
    // 2. Apply context based on 'type' (symptom_checker, general_assistant, billing)
    // 3. Request the response in the specified 'language'
    
    let reply = "";
    
    if (type === 'symptom_checker') {
      reply = `[Symptom Checker / ${language}] Based on your input: "${message}", I recommend consulting a General Physician. This is not medical advice.`;
    } else if (type === 'billing') {
      reply = `[Billing Assistant / ${language}] I can help with invoice inquiries related to "${message}". Please provide your Patient ID.`;
    } else {
      reply = `[General Assistant / ${language}] Hello! I received your query: "${message}". How else can I assist with your healthcare needs today?`;
    }
    
    res.json({ status: 'success', reply });
  });

  app.get('/api/ehr', (req, res) => {
    const query = req.query.q;
    res.json({
      status: 'success',
      data: [
        { id: 'EHR-1001', patientName: 'Santosh Kumar', lastVisit: '2026-04-10', condition: 'Hypertension' },
        { id: 'EHR-1002', patientName: 'Jane Doe', lastVisit: '2026-04-18', condition: 'Asthma Follow-up' }
      ]
    });
  });

  app.post('/api/appointments', (req, res) => {
    const { patientId, date, department } = req.body;
    res.json({
      status: 'success',
      message: 'Appointment booked successfully.',
      data: { appointmentId: 'APPT-' + Math.floor(Math.random() * 10000), date, department }
    });
  });

  app.post('/api/chat-query', async (req, res) => {
    const { mode, message } = req.body;
    
    try {
      let promptContext = "";
      if (mode === 'billing') {
         promptContext = "You are a highly efficient hospital billing assistant for MedSync. Help the patient track invoices and insurance. Keep responses brief and precise.";
      } else {
         promptContext = "You are an intelligent clinical Health Advisor for MedSync. Answer medical questions, offer wellness tips, and triage symptoms carefully. Do NOT offer definitive diagnoses, recommend a doctor visit if severe. Keep it empathetic and professional.";
      }

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
          { role: 'user', parts: [{ text: `${promptContext}\n\nPatient Query: ${message}` }] }
        ]
      });

      res.json({ status: 'success', reply: response.text });
    } catch (e) {
      console.error("Gemini API Error:", e);
      res.json({ status: 'error', reply: 'I am currently facing network issues, please consult the hospital reception for immediate queries.' });
    }
  });

  // ----------------------------------------
  // Vite Fallback for SPA
  // ----------------------------------------
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`MedSync Server running on http://localhost:${PORT}`);
  });
}

startServer();
