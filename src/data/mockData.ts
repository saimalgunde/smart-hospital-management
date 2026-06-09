import { Doctor, Patient, Appointment, QueuePrediction, SystemMetrics } from "../types";

export const mockDoctors: Doctor[] = [
  {
    id: "DOC101",
    name: "Dr. Aditi Sharma",
    specialty: "Senior Cardiologist",
    avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200",
    availability: ["Mon 09:00 - 13:00", "Tue 09:00 - 13:00", "Wed 14:00 - 18:00", "Fri 09:00 - 15:00"],
    rating: 4.9,
    experienceYears: 16,
    patientsCount: 2450,
    telemedicineActive: true,
    department: "Cardiology",
    status: "Available"
  },
  {
    id: "DOC202",
    name: "Dr. Rajesh Iyer",
    specialty: "Neurologist & Brain Specialist",
    avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200",
    availability: ["Mon 13:00 - 17:00", "Tue 13:00 - 17:00", "Thu 09:00 - 13:00", "Fri 10:00 - 14:00"],
    rating: 4.8,
    experienceYears: 14,
    patientsCount: 1820,
    telemedicineActive: true,
    department: "Neurology",
    status: "In Consultation"
  },
  {
    id: "DOC303",
    name: "Dr. Priyanjali Nair",
    specialty: "Senior Pediatrics Consultant",
    avatar: "https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=200",
    availability: ["Tue 10:00 - 16:00", "Wed 09:00 - 15:00", "Thu 13:00 - 18:00"],
    rating: 4.9,
    experienceYears: 10,
    patientsCount: 1950,
    telemedicineActive: false,
    department: "Pediatrics",
    status: "Available"
  },
  {
    id: "DOC404",
    name: "Dr. Sandeep Malhotra",
    specialty: "Orthopedic & Joint Surgeon",
    avatar: "https://images.unsplash.com/photo-1622908000067-29c173ae9459?auto=format&fit=crop&q=80&w=200",
    availability: ["Mon 08:00 - 12:00", "Wed 08:00 - 12:00", "Thu 14:00 - 17:00"],
    rating: 4.7,
    experienceYears: 18,
    patientsCount: 3100,
    telemedicineActive: true,
    department: "Orthopedics",
    status: "On Call"
  },
  {
    id: "DOC505",
    name: "Dr. Sunita Deshmukh",
    specialty: "Consultant Dermatologist",
    avatar: "https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?auto=format&fit=crop&q=80&w=200",
    availability: ["Wed 12:00 - 18:00", "Thu 09:00 - 14:00", "Fri 13:00 - 17:00"],
    rating: 4.9,
    experienceYears: 9,
    patientsCount: 1140,
    telemedicineActive: true,
    department: "Dermatology",
    status: "Available"
  },
  {
    id: "DOC606",
    name: "Dr. Venkat Raman",
    specialty: "Ayurveda & Integrative Medicine Specialist",
    avatar: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=200",
    availability: ["Mon 09:00 - 17:00", "Tue 09:00 - 17:00", "Fri 09:00 - 12:00"],
    rating: 4.9,
    experienceYears: 22,
    patientsCount: 4200,
    telemedicineActive: true,
    department: "Ayush & Wellness",
    status: "Available"
  }
];

export const mockPatients: Patient[] = [
  {
    id: "PAT101",
    name: "Rohan Mehta",
    age: 34,
    gender: "Male",
    bloodGroup: "O+",
    phone: "+91 98200 12345",
    email: "rohan.mehta@swastha.in",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150",
    medicalHistory: ["Mild Hypertension (Diagnosed 2024)", "Dust Allergies", "Panchakarma Detox Therapy (2025)"],
    lastVisit: "2026-05-12",
    nextAppointment: "2026-06-10",
    status: "Under Observation"
  },
  {
    id: "PAT202",
    name: "Priya Sharma",
    age: 28,
    gender: "Female",
    bloodGroup: "A-",
    phone: "+91 98100 54321",
    email: "priya.sharma@swastha.in",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
    medicalHistory: ["Migraine with Aura (Diagnosed 2023)", "Vitamin D3 Deficiency"],
    lastVisit: "2026-06-02",
    nextAppointment: "2026-06-08",
    status: "Active"
  },
  {
    id: "PAT303",
    name: "Vikram Patel",
    age: 45,
    gender: "Male",
    bloodGroup: "AB+",
    phone: "+91 98980 98765",
    email: "vikram.patel@gujarattech.org",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
    medicalHistory: ["Type 2 Diabetes (Managed via Metformin)", "High Cholesterol"],
    lastVisit: "2026-04-18",
    nextAppointment: "2026-06-12",
    status: "Active"
  },
  {
    id: "PAT404",
    name: "Aditi Guha",
    age: 62,
    gender: "Female",
    bloodGroup: "B+",
    phone: "+91 94330 45678",
    email: "aditi.guha@kolkatamail.in",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150",
    medicalHistory: ["Osteoarthritis (Bilateral Knees)", "Chronic Insomnia"],
    lastVisit: "2025-11-20",
    status: "Discharged"
  },
  {
    id: "PAT505",
    name: "Arjun Rawat",
    age: 52,
    gender: "Male",
    bloodGroup: "O+",
    phone: "+91 99100 78912",
    email: "arjun.rawat@delhispaces.in",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150",
    medicalHistory: ["Cardiac Arrhythmia (Controlled)", "Gout", "Aspirin Sensitivity"],
    lastVisit: "2026-06-05",
    nextAppointment: "2026-06-08",
    status: "Under Observation"
  }
];

export const mockAppointments: Appointment[] = [
  {
    id: "apt-1",
    patientId: "PAT202",
    patientName: "Priya Sharma",
    patientAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
    doctorId: "DOC202",
    doctorName: "Dr. Rajesh Iyer",
    date: "2026-06-08",
    time: "10:30",
    durationMinutes: 30,
    department: "Neurology",
    reason: "Severe migraine onset review and bio-neurology feedback",
    status: "Pending",
    priority: "Urgent",
    type: "In-Person"
  },
  {
    id: "apt-2",
    patientId: "PAT505",
    patientName: "Arjun Rawat",
    patientAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150",
    doctorId: "DOC101",
    doctorName: "Dr. Aditi Sharma",
    date: "2026-06-08",
    time: "11:15",
    durationMinutes: 45,
    department: "Cardiology",
    reason: "Post-arrhythmia routine ECG review & Holter monitoring test data",
    status: "Confirmed",
    priority: "Routine",
    type: "In-Person"
  },
  {
    id: "apt-3",
    patientId: "PAT101",
    patientName: "Rohan Mehta",
    patientAvatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150",
    doctorId: "DOC606",
    doctorName: "Dr. Venkat Raman",
    date: "2026-06-10",
    time: "09:30",
    durationMinutes: 30,
    department: "Ayush & Wellness",
    reason: "Ayurvedic wellness assessment and stress management review",
    status: "Confirmed",
    priority: "Routine",
    type: "Telemedicine"
  },
  {
    id: "apt-4",
    patientId: "PAT303",
    patientName: "Vikram Patel",
    patientAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
    doctorId: "DOC303",
    doctorName: "Dr. Priyanjali Nair",
    date: "2026-06-12",
    time: "14:00",
    durationMinutes: 30,
    department: "Pediatrics",
    reason: "Immunization card review and growth monitoring metrics",
    status: "Confirmed",
    priority: "Routine",
    type: "In-Person"
  }
];

export const mockQueuePredictions: QueuePrediction[] = [
  {
    department: "Cardiology",
    queueLength: 8,
    averageWaitMinutes: 14,
    activeDoctors: 3,
    congestionLevel: "Moderate",
    bottleneckFactor: "Routine pre-op ECG recordings and digital report approvals.",
    optimizationAction: "Deploy sub-clinician to Ward B check-in desk to clear queue.",
    predictiveTrafficCurve: [6, 8, 10, 5]
  },
  {
    department: "Neurology",
    queueLength: 11,
    averageWaitMinutes: 28,
    activeDoctors: 1,
    congestionLevel: "Critical",
    bottleneckFactor: "Extended MRI scans and expert cognitive response testing.",
    optimizationAction: "Redirect minor headache surveys to Tele-consultation lobby.",
    predictiveTrafficCurve: [12, 11, 14, 8]
  },
  {
    department: "Ayush & Wellness",
    queueLength: 3,
    averageWaitMinutes: 9,
    activeDoctors: 2,
    congestionLevel: "Low",
    bottleneckFactor: "Quick digital pulse reading and counseling flows.",
    optimizationAction: "Maintain currently active holistic wellness guidance charts.",
    predictiveTrafficCurve: [3, 4, 3, 2]
  },
  {
    department: "Dermatology",
    queueLength: 5,
    averageWaitMinutes: 12,
    activeDoctors: 2,
    congestionLevel: "Low",
    bottleneckFactor: "Quick AI-assisted skin image analytics workflow is optimal.",
    optimizationAction: "No triage shift needed during this medical interval.",
    predictiveTrafficCurve: [4, 5, 4, 3]
  }
];

export const initialSystemMetrics: SystemMetrics = {
  totalPatients: 4920,
  todayAppointmentsCount: 42,
  doctorsAvailableCount: 22,
  currentQueueCount: 31,
  averageWaitingTimeMinutes: 18,
  revenueOverviewUSD: 2459000, // Read as ₹24,59,000 INR
  departments: [
    { name: "Cardiology", patients: 1120, occupancyRate: 78, revenue: 842000 },
    { name: "Neurology", patients: 680, occupancyRate: 92, revenue: 624000 },
    { name: "Ayush & Wellness", patients: 1450, occupancyRate: 85, revenue: 512000 },
    { name: "Dermatology", patients: 540, occupancyRate: 48, revenue: 238000 },
    { name: "Pediatrics", patients: 1130, occupancyRate: 72, revenue: 243000 }
  ]
};

export const sampleTelemetryData = [
  { time: "08:00", waitTime: 12, cardiology: 3, neurology: 2, ayush: 1, orthopedics: 2 },
  { time: "09:00", waitTime: 15, cardiology: 4, neurology: 4, ayush: 2, orthopedics: 3 },
  { time: "10:00", waitTime: 22, cardiology: 6, neurology: 8, ayush: 3, orthopedics: 4 },
  { time: "11:00", waitTime: 25, cardiology: 5, neurology: 9, ayush: 3, orthopedics: 5 },
  { time: "12:00", waitTime: 18, cardiology: 3, neurology: 7, ayush: 2, orthopedics: 4 },
  { time: "13:00", waitTime: 14, cardiology: 2, neurology: 4, ayush: 1, orthopedics: 3 },
  { time: "14:00", waitTime: 19, cardiology: 4, neurology: 5, ayush: 2, orthopedics: 5 },
  { time: "15:00", waitTime: 16, cardiology: 5, neurology: 3, ayush: 2, orthopedics: 4 },
  { time: "16:00", waitTime: 11, cardiology: 3, neurology: 2, ayush: 1, orthopedics: 2 }
];

export const sampleDepartmentBreakdown = [
  { name: "Cardiology", value: 30, color: "#3b82f6" },
  { name: "Neurology", value: 18, color: "#8b5cf6" },
  { name: "Ayush & Wellness", value: 32, color: "#14b8a6" },
  { name: "Pediatrics", value: 14, color: "#ec4899" },
  { name: "Other wings", value: 6, color: "#64748b" }
];
