export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  avatar: string;
  availability: string[]; // e.g. ["Mon 9:00 - 13:00", "Wed 14:00 - 17:00"]
  rating: number;
  experienceYears: number;
  patientsCount: number;
  telemedicineActive: boolean;
  department: string;
  status: "Available" | "In Consultation" | "On Call" | "Off Duty" | "On Duty";
  hospitalId?: string;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  bloodGroup: string;
  phone: string;
  email: string;
  avatar: string;
  medicalHistory: string[];
  lastVisit: string;
  nextAppointment?: string;
  status: "Active" | "Discharged" | "Under Observation";
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  patientAvatar?: string;
  doctorId: string;
  doctorName: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  durationMinutes: number;
  department: string;
  reason: string;
  status: "Confirmed" | "Pending" | "Completed" | "Cancelled";
  priority: "Routine" | "Urgent" | "Emergency";
  type: "In-Person" | "Telemedicine";
  queuePosition?: number;
  triageStep?: "Check-In" | "Nurse Triage" | "Clinical Review" | "Prescription Link" | "Completed";
  lastNotifiedPosition?: number;
  lastNotifiedStep?: string;
  hospitalId?: string;
}

export interface QueuePrediction {
  department: string;
  queueLength: number;
  averageWaitMinutes: number;
  activeDoctors: number;
  congestionLevel: "Low" | "Moderate" | "Critical";
  bottleneckFactor: string;
  optimizationAction: string;
  predictiveTrafficCurve: number[]; // multiplier value array for next 4 hours
}

export interface ChatMessage {
  id: string;
  sender: "user" | "ai" | "system";
  content: string;
  timestamp: string;
}

export interface SystemMetrics {
  totalPatients: number;
  todayAppointmentsCount: number;
  doctorsAvailableCount: number;
  currentQueueCount: number;
  averageWaitingTimeMinutes: number;
  revenueOverviewUSD: number;
  departments: {
    name: string;
    patients: number;
    occupancyRate: number;
    revenue: number;
  }[];
}

export interface HospitalDetails {
  id: string;
  name: string;
  city: string;
  state: string;
  tier: string;
  bedsCount: number;
  telemedicineActive: boolean;
  assignedDepartmentNames: string[];
}
