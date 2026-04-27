# MedSync: Digital Healthcare Management System

MedSync is a responsive, high-availability web platform designed to solve system fragmentation and downtime in clinical settings. It provides intelligent automation via AI, while adhering to the "One Glance" UX rule for critical data visibility.

## Microservices Architecture

To ensure scalability and reliability during peak hours, MedSync employs a Microservices Architecture on the backend (conceptualized in this Node.js/Express implementation for demonstration).

### Key Architectural Components:

1. **API Gateway**:
   - `server.ts` acts as the entry point, routing requests to the appropriate service domains.
   
2. **EHR Service (`/api/ehr`)**:
   - Designed for high-speed indexing.
   - Separate database read-replicas for Electronic Health Records (EHR) ensure that during peak clinical hours, patient history retrieval is not bottlenecked by billing or scheduling transactions.
   
3. **Scheduling Service (`/api/appointments`)**:
   - Handles patient self-scheduling.
   - Synchronizes asynchronously with doctor availability calendars using event-driven communication (e.g., Kafka or RabbitMQ placeholders) to prevent double-booking.

4. **AI & Communications Service (`/api/chat-query`)**:
   - A dedicated Python/Node NLP microservice processing the Symptom Detector, Billing Assistant, and General Health bots.
   - Operates independently so high AI computational load never slows down the core clinical EHR service.

5. **Authentication & RBAC (Role-Based Access Control)**:
   - Uses JWT (JSON Web Tokens). 
   - Role boundaries ensure Doctors, Patients, and Admins access only authorized micro-frontends and services.

### Database Schema Structure (MySQL Plan)
- **Table: Patients** (id, name, dob, contact, persona_type)
- **Table: EHR_Records** (id, patient_id, vital_signs, clinical_notes, timestamp) -> Indexed on `patient_id` and `timestamp`.
- **Table: Appointments** (id, patient_id, doctor_id, scheduled_time, status)
- **Table: Billing** (id, patient_id, amount, insurance_status)

*This microservices approach combined with mobile-first "One-Glance" UX ensures MedSync is robust, intelligent, and highly available.*
