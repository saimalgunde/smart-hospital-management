import React, { useState } from "react";
import { 
  Database, 
  Trash2, 
  UserPlus, 
  UserCheck, 
  Stethoscope, 
  Plus, 
  Check, 
  Sparkles, 
  RefreshCw, 
  Calendar, 
  Activity, 
  Lock, 
  PlusCircle, 
  X,
  FilePlus,
  Compass
} from "lucide-react";
import { Doctor, Patient, Appointment, SystemMetrics } from "../types";

// Unique Avatar preset galleries to make setup fun and instantly professional
const DOCTOR_AVATAR_PRESETS = [
  { label: "Modern Male Doc 1", url: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200" },
  { label: "Modern Female Doc 1", url: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200" },
  { label: "Experienced Male Doc 2", url: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=200" },
  { label: "Experienced Female Doc 2", url: "https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=200" }
];

const PATIENT_AVATAR_PRESETS = [
  { label: "Professional Male 1", url: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150" },
  { label: "Professional Female 1", url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150" },
  { label: "Tech Male 2", url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150" },
  { label: "Senior Female 2", url: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150" }
];

interface ClinicSetupManagerProps {
  doctors: Doctor[];
  patients: Patient[];
  appointments: Appointment[];
  setDoctors: React.Dispatch<React.SetStateAction<Doctor[]>>;
  setPatients: React.Dispatch<React.SetStateAction<Patient[]>>;
  setAppointments: React.Dispatch<React.SetStateAction<Appointment[]>>;
  setNotifications: React.Dispatch<React.SetStateAction<string[]>>;
  setSystemMetrics: React.Dispatch<React.SetStateAction<SystemMetrics>>;
  isDarkMode: boolean;
  onAutoSeed: () => void;
  onFullDeepClear?: () => void;
}

export default function ClinicSetupManager({
  doctors,
  patients,
  appointments,
  setDoctors,
  setPatients,
  setAppointments,
  setNotifications,
  setSystemMetrics,
  isDarkMode,
  onAutoSeed,
  onFullDeepClear
}: ClinicSetupManagerProps) {
  // Tabs: "purge", "doctor", "patient", "appointment"
  const [activeFormTab, setActiveFormTab] = useState<"purge" | "doctor" | "patient" | "appointment">("purge");

  // Form states: Doctor
  const [docName, setDocName] = useState("");
  const [docSpecialty, setDocSpecialty] = useState("");
  const [docDept, setDocDept] = useState("Cardiology");
  const [docExp, setDocExp] = useState("10");
  const [docRating, setDocRating] = useState("4.8");
  const [docTele, setDocTele] = useState(true);
  const [docSelectedAvatar, setDocSelectedAvatar] = useState(DOCTOR_AVATAR_PRESETS[0].url);
  const [docCustomAvatar, setDocCustomAvatar] = useState("");
  const [docAvailabilityInput, setDocAvailabilityInput] = useState("Mon 09:00 - 13:00, Wed 14:00 - 18:05");

  // Form states: Patient
  const [patName, setPatName] = useState("");
  const [patAge, setPatAge] = useState("30");
  const [patGender, setPatGender] = useState("Male");
  const [patBlood, setPatBlood] = useState("O+");
  const [patPhone, setPatPhone] = useState("+91 98000 12345");
  const [patEmail, setPatEmail] = useState("");
  const [patSelectedAvatar, setPatSelectedAvatar] = useState(PATIENT_AVATAR_PRESETS[0].url);
  const [patCustomAvatar, setPatCustomAvatar] = useState("");
  const [patStatus, setPatStatus] = useState<"Active" | "Discharged" | "Under Observation">("Active");
  const [patHistory, setPatHistory] = useState("No major clinical logs registered. Normal vitals.");

  // Form states: Appointment
  const [aptPatId, setAptPatId] = useState("");
  const [aptDocId, setAptDocId] = useState("");
  const [aptDate, setAptDate] = useState("2026-06-08");
  const [aptTime, setAptTime] = useState("11:30");
  const [aptDuration, setAptDuration] = useState("30");
  const [aptType, setAptType] = useState<"In-Person" | "Telemedicine">("In-Person");
  const [aptPriority, setAptPriority] = useState<"Routine" | "Urgent" | "Emergency">("Routine");
  const [aptReason, setAptReason] = useState("");

  // Handler: Pure Wipe All Data
  const handlePurgeAll = () => {
    if (confirm("Are you absolutely sure you want to PURGE all database records? This deletes every single active doctor, registered patient, and custom appointment!")) {
      setDoctors([]);
      setPatients([]);
      setAppointments([]);
      
      // Reset metrics
      setSystemMetrics(prev => ({
        ...prev,
        totalPatients: 0,
        todayAppointmentsCount: 0,
        doctorsAvailableCount: 0,
        currentQueueCount: 0,
        averageWaitingTimeMinutes: 0,
        departments: prev.departments.map(d => ({ ...d, patients: 0, revenue: 0, occupancyRate: 0 }))
      }));

      setNotifications(prev => [
        `🧹 SYSTEM PURGE COMPLETE: Wiped all clinical profiles, patient files, and scheduled records. Dashboard reset to clean slate.`,
        ...prev
      ]);
      alert("Database purged! All doctors, patients, and bookings have been deleted. You can now build from scratch!");
    }
  };

  // Handler: Create Doctor
  const handleCreateDoctor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docName.trim() || !docSpecialty.trim()) {
      alert("Please fill out Doctor Name and Clinical Specialty.");
      return;
    }

    const docId = `doc-${Date.now()}`;
    const newDoc: Doctor = {
      id: docId,
      name: docName.startsWith("Dr. ") ? docName : `Dr. ${docName}`,
      specialty: docSpecialty,
      avatar: docCustomAvatar.trim() || docSelectedAvatar,
      availability: docAvailabilityInput.split(",").map(s => s.trim()).filter(Boolean),
      rating: parseFloat(docRating) || 4.8,
      experienceYears: parseInt(docExp) || 8,
      patientsCount: 0,
      telemedicineActive: docTele,
      department: docDept,
      status: "Available"
    };

    setDoctors(prev => [...prev, newDoc]);
    setSystemMetrics(prev => ({
      ...prev,
      doctorsAvailableCount: prev.doctorsAvailableCount + 1
    }));
    
    setNotifications(prev => [
      `🩺 REGISTRY: New clinician record generated for ${newDoc.name} (${newDoc.specialty}) inside department ${newDoc.department}.`,
      ...prev
    ]);

    // Reset Form
    setDocName("");
    setDocSpecialty("");
    setDocAvailabilityInput("Mon 09:00 - 13:00, Wed 14:00 - 18:05");
    alert(`Clinician ${newDoc.name} registered successfully!`);
  };

  // Handler: Create Patient
  const handleCreatePatient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patName.trim()) {
      alert("Please enter patient name.");
      return;
    }

    const patId = `pat-${Date.now()}`;
    const resolvedEmail = patEmail.trim() || `${patName.trim().toLowerCase().replace(/\s+/g, ".")}@swastha.in`;

    const newPatient: Patient = {
      id: patId,
      name: patName,
      age: parseInt(patAge) || 30,
      gender: patGender,
      bloodGroup: patBlood,
      phone: patPhone,
      email: resolvedEmail,
      avatar: patCustomAvatar.trim() || patSelectedAvatar,
      medicalHistory: patHistory.split("\n").map(s => s.trim()).filter(Boolean),
      lastVisit: new Date().toISOString().split("T")[0],
      status: patStatus
    };

    setPatients(prev => [...prev, newPatient]);
    setSystemMetrics(prev => ({
      ...prev,
      totalPatients: prev.totalPatients + 1
    }));

    setNotifications(prev => [
      `🛡️ REGISTRY: Registered new patient ${newPatient.name}. Phone ${newPatient.phone} mapped, HIPAA security key generated.`,
      ...prev
    ]);

    // Reset Form
    setPatName("");
    setPatPhone("+91 98000 12345");
    setPatEmail("");
    setPatHistory("No major clinical logs registered. Normal vitals.");
    alert(`Patient ${newPatient.name} registered successfully!`);
  };

  // Handler: Create Appointment
  const handleCreateAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aptPatId || !aptDocId) {
      alert("Please select both a Registered Patient and a Certified Doctor for booking.");
      return;
    }

    const patientObj = patients.find(p => p.id === aptPatId);
    const doctorObj = doctors.find(d => d.id === aptDocId);

    if (!patientObj || !doctorObj) {
      alert("Selected doctor or patient records could not be resolved.");
      return;
    }

    const newApt: Appointment = {
      id: `apt-${Date.now()}`,
      patientId: patientObj.id,
      patientName: patientObj.name,
      patientAvatar: patientObj.avatar,
      doctorId: doctorObj.id,
      doctorName: doctorObj.name,
      date: aptDate,
      time: aptTime,
      durationMinutes: parseInt(aptDuration) || 30,
      department: doctorObj.department,
      reason: aptReason.trim() || "Routine General Wellness Consult",
      status: "Confirmed",
      priority: aptPriority,
      type: aptType
    };

    setAppointments(prev => [newApt, ...prev]);
    
    // Update doctor patient counter & system metrics
    setDoctors(prev => prev.map(d => d.id === doctorObj.id ? { ...d, patientsCount: d.patientsCount + 1 } : d));
    setSystemMetrics(prev => ({
      ...prev,
      todayAppointmentsCount: prev.todayAppointmentsCount + 1,
      currentQueueCount: prev.currentQueueCount + 1
    }));

    setNotifications(prev => [
      `🗓️ CLINICAL BOOKING: Scheduled appointment for ${patientObj.name} with ${doctorObj.name} on ${aptDate} at ${aptTime}.`,
      ...prev
    ]);

    setAptReason("");
    alert(`Appointment scheduled successfully! ${patientObj.name} is now queued for ${doctorObj.name}.`);
  };

  return (
    <div className={`p-6 rounded-3xl border ${isDarkMode ? "bg-slate-900/40 border-white/5" : "bg-white border-slate-200 shadow-xl"} overflow-hidden`}>
      
      {/* Branding and Description */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-5">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-gradient-to-br from-teal-500 to-blue-500 rounded-2xl text-white shadow-lg">
            <Database className="w-5.5 h-5.5" />
          </div>
          <div>
            <h3 className={`text-base font-bold ${isDarkMode ? "text-white" : "text-slate-900"}`}>Apex Swastha Setup & Clinic Builder</h3>
            <p className="text-xs text-slate-400 mt-0.5">Purge standard placeholder seed templates and design your own medical database from scratch.</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button 
            type="button"
            onClick={onAutoSeed}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold border flex items-center gap-1.5 hover:cursor-pointer hover:scale-101 transition-all ${
              isDarkMode 
                ? "bg-slate-800/80 border-slate-700/60 text-slate-200 hover:bg-slate-800" 
                : "bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200"
            }`}
          >
            <RefreshCw className="w-3.5 h-3.5 text-teal-400" />
            Restore Starter Demo Database
          </button>
        </div>
      </div>

      {/* Database State Highlights */}
      <div className="grid grid-cols-3 gap-4 my-5">
        <div className={`p-3.5 rounded-2xl border text-center ${isDarkMode ? "bg-slate-950/40 border-white/5" : "bg-slate-50 border-slate-100 shadow-sm"}`}>
          <span className="text-[10px] text-slate-500 uppercase tracking-widest block font-bold">Registered Doctors</span>
          <span className={`text-2xl font-black font-mono transition-all ${doctors.length === 0 ? "text-red-400" : "text-teal-400"}`}>
            {doctors.length}
          </span>
        </div>
        <div className={`p-3.5 rounded-2xl border text-center ${isDarkMode ? "bg-slate-950/40 border-white/5" : "bg-slate-50 border-slate-100 shadow-sm"}`}>
          <span className="text-[10px] text-slate-500 uppercase tracking-widest block font-bold">Total Patients</span>
          <span className={`text-2xl font-black font-mono transition-all ${patients.length === 0 ? "text-red-400" : "text-amber-400"}`}>
            {patients.length}
          </span>
        </div>
        <div className={`p-3.5 rounded-2xl border text-center ${isDarkMode ? "bg-slate-950/40 border-white/5" : "bg-slate-50 border-slate-100 shadow-sm"}`}>
          <span className="text-[10px] text-slate-500 uppercase tracking-widest block font-bold">Active Bookings</span>
          <span className={`text-2xl font-black font-mono transition-all ${appointments.length === 0 ? "text-red-400" : "text-blue-400"}`}>
            {appointments.length}
          </span>
        </div>
      </div>

      {/* Form tab selector */}
      <div className="flex border-b border-white/5 pb-2.5 mb-5 space-x-1 overflow-x-auto">
        <button
          onClick={() => setActiveFormTab("purge")}
          className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 hover:cursor-pointer ${
            activeFormTab === "purge"
              ? "bg-red-500/10 text-red-400 border border-red-500/20"
              : "text-slate-400 hover:text-white"
          }`}
        >
          <Trash2 className="w-3.5 h-3.5" />
          Purge Console
        </button>
        <button
          onClick={() => setActiveFormTab("doctor")}
          className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 hover:cursor-pointer ${
            activeFormTab === "doctor"
              ? "bg-teal-500/10 text-teal-400 border border-teal-500/20"
              : "text-slate-400 hover:text-white"
          }`}
        >
          <Stethoscope className="w-3.5 h-3.5" />
          Add Certified Doctor
        </button>
        <button
          onClick={() => setActiveFormTab("patient")}
          className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 hover:cursor-pointer ${
            activeFormTab === "patient"
              ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
              : "text-slate-400 hover:text-white"
          }`}
        >
          <UserPlus className="w-3.5 h-3.5" />
          Register Patient
        </button>
        <button
          onClick={() => setActiveFormTab("appointment")}
          className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 hover:cursor-pointer ${
            activeFormTab === "appointment"
              ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
              : "text-slate-400 hover:text-white"
          }`}
        >
          <Calendar className="w-3.5 h-3.5" />
          Create Booking
        </button>
      </div>

      {/* Content panes */}
      <div>
        
        {/* TABS: PURGE */}
        {activeFormTab === "purge" && (
          <div className="space-y-4 pt-1">
            <div className={`p-4 rounded-2xl border ${isDarkMode ? "bg-red-950/10 border-red-500/20 text-red-200" : "bg-red-50 border-red-100 text-red-800"} flex gap-3`}>
              <Trash2 className="w-5 h-5 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider">Dangerous Slates Administration</h4>
                <p className="text-xs mt-1 leading-normal">
                  Clicking the purge button will completely wipe all registered clinical specialists, hospital queue predictions, diagnostic patient files, and scheduled appointments from local states.
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={handlePurgeAll}
                className="flex-1 py-3 bg-gradient-to-r from-red-600/40 to-pink-600/40 hover:from-red-600/65 hover:to-pink-600/65 border border-red-500/30 text-red-200 font-sans text-xs font-bold rounded-xl flex items-center justify-center gap-2 hover:cursor-pointer transition-all uppercase tracking-wide"
              >
                <Trash2 className="w-4 h-4" />
                Purge Records (Wipe Database)
              </button>

              {onFullDeepClear && (
                <button
                  type="button"
                  onClick={onFullDeepClear}
                  className="flex-1 py-3 bg-gradient-to-r from-red-700 to-red-900 border border-red-600/80 text-white font-sans text-xs font-black rounded-xl flex items-center justify-center gap-2 hover:cursor-pointer shadow-[0_0_15px_rgba(239,68,68,0.25)] active:scale-98 hover:brightness-110 transition-all uppercase tracking-wide"
                >
                  🔥 Deep Permanent Reset (All App History)
                </button>
              )}
            </div>
            
            <p className="text-[10px] text-slate-500 text-center font-mono leading-relaxed mt-4">
              🛡️ Note: System resets system metrics automatically to perfect empty state on purge. Deep Permanent Reset also clears all persistent local storage cache and notification alert logs.
            </p>
          </div>
        )}

        {/* TABS: CREATE DOCTOR */}
        {activeFormTab === "doctor" && (
          <form onSubmit={handleCreateDoctor} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-400 text-xs font-sans mb-1.5 font-medium">Doctor Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Dr. Satya Venkat"
                  value={docName}
                  onChange={(e) => setDocName(e.target.value)}
                  className="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 text-xs font-sans mb-1.5 font-medium">Specialty Description</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Chief Cardiologist"
                  value={docSpecialty}
                  onChange={(e) => setDocSpecialty(e.target.value)}
                  className="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-teal-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-slate-400 text-xs font-sans mb-1.5 font-medium">Hospital Wing / Dept</label>
                <select
                  value={docDept}
                  onChange={(e) => setDocDept(e.target.value)}
                  className="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none"
                >
                  <option value="Cardiology">Cardiology</option>
                  <option value="Neurology">Neurology</option>
                  <option value="Ayush & Wellness">Ayush & Wellness</option>
                  <option value="Pediatrics">Pediatrics</option>
                  <option value="Dermatology">Dermatology</option>
                  <option value="Orthopedics">Orthopedics</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 text-xs font-sans mb-1.5 font-medium">Experience (Years)</label>
                <input
                  type="number"
                  placeholder="e.g. 12"
                  value={docExp}
                  onChange={(e) => setDocExp(e.target.value)}
                  className="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-400 text-xs font-sans mb-1.5 font-medium">Consulting Rating</label>
                <input
                  type="text"
                  placeholder="e.g. 4.9"
                  value={docRating}
                  onChange={(e) => setDocRating(e.target.value)}
                  className="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none"
                />
              </div>

              <div className="flex items-center pt-5">
                <label className="flex items-center gap-2 text-xs text-slate-300 hover:cursor-pointer">
                  <input
                    type="checkbox"
                    checked={docTele}
                    onChange={(e) => setDocTele(e.target.checked)}
                    className="accent-teal-500 rounded text-slate-950"
                  />
                  <span>Teleconsult Active?</span>
                </label>
              </div>
            </div>

            {/* Availability Blocks */}
            <div>
              <label className="block text-slate-400 text-xs font-sans mb-1.5 font-medium">Weekly Consultation Slots (comma separated)</label>
              <input
                type="text"
                placeholder="Mon 09:00 - 13:00, Tue 13:00 - 17:00, Fri 09:00 - 12:00"
                value={docAvailabilityInput}
                onChange={(e) => setDocAvailabilityInput(e.target.value)}
                className="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-teal-500 font-mono"
              />
            </div>

            {/* Avatar Preset block */}
            <div>
              <span className="block text-slate-400 text-xs font-sans mb-2 font-medium">Clinician Portrait Avatar Preset</span>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
                {DOCTOR_AVATAR_PRESETS.map((pSet) => (
                  <button
                    key={pSet.label}
                    type="button"
                    onClick={() => {
                      setDocSelectedAvatar(pSet.url);
                      setDocCustomAvatar("");
                    }}
                    className={`p-2 rounded-xl border flex items-center gap-2 transition-all text-left ${
                      docSelectedAvatar === pSet.url && !docCustomAvatar
                        ? "bg-teal-500/10 border-teal-500/40 text-teal-300"
                        : "bg-slate-950/40 border-white/5 text-slate-400 hover:bg-slate-900"
                    }`}
                  >
                    <img src={pSet.url} className="w-7 h-7 rounded-lg object-cover" />
                    <span className="text-[10px] font-sans truncate">{pSet.label}</span>
                  </button>
                ))}
              </div>
              
              <div className="mt-3">
                <input
                  type="text"
                  placeholder="Or paste external Unsplash/web avatar image URL..."
                  value={docCustomAvatar}
                  onChange={(e) => setDocCustomAvatar(e.target.value)}
                  className="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-600 focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-400 hover:to-blue-500 text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:cursor-pointer shadow-lg active:scale-98 transition-all"
            >
              Add Clinician to Hospital Roster
            </button>
          </form>
        )}

        {/* TABS: CREATE PATIENT */}
        {activeFormTab === "patient" && (
          <form onSubmit={handleCreatePatient} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-slate-400 text-xs font-sans mb-1.5 font-medium">Patient Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Aarav Gupta"
                  value={patName}
                  onChange={(e) => setPatName(e.target.value)}
                  className="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-400 text-xs font-sans mb-1.5 font-medium">Age</label>
                <input
                  type="number"
                  required
                  placeholder="29"
                  value={patAge}
                  onChange={(e) => setPatAge(e.target.value)}
                  className="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-400 text-xs font-sans mb-1.5 font-medium">Gender</label>
                <select
                  value={patGender}
                  onChange={(e) => setPatGender(e.target.value)}
                  className="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-slate-400 text-xs font-sans mb-1.5 font-medium">Blood Group</label>
                <select
                  value={patBlood}
                  onChange={(e) => setPatBlood(e.target.value)}
                  className="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none"
                >
                  <option value="A+">A+</option>
                  <option value="B+">B+</option>
                  <option value="O+">O+</option>
                  <option value="AB+">AB+</option>
                  <option value="A-">A-</option>
                  <option value="B-">B-</option>
                  <option value="O-">O-</option>
                  <option value="AB-">AB-</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 text-xs font-sans mb-1.5 font-medium">Phone</label>
                <input
                  type="text"
                  required
                  placeholder="+91 98000 12345"
                  value={patPhone}
                  onChange={(e) => setPatPhone(e.target.value)}
                  className="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-400 text-xs font-sans mb-1.5 font-medium">Email Address (Optional)</label>
                <input
                  type="email"
                  placeholder="aarav.gupta@swastha.in"
                  value={patEmail}
                  onChange={(e) => setPatEmail(e.target.value)}
                  className="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-400 text-xs font-sans mb-1.5 font-medium">Diagnosis State</label>
                <select
                  value={patStatus}
                  onChange={(e) => setPatStatus(e.target.value as any)}
                  className="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none"
                >
                  <option value="Active">Active</option>
                  <option value="Under Observation">Under Observation</option>
                  <option value="Discharged">Discharged</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-slate-400 text-xs font-sans mb-1.5 font-medium">Clinical Past Medical History Log (One per line)</label>
              <textarea
                placeholder="Mild Hypertension (diagnosed 2024)&#10;Seasonal pollen allergies"
                value={patHistory}
                rows={2}
                onChange={(e) => setPatHistory(e.target.value)}
                className="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-teal-500"
              />
            </div>

            {/* Avatar Preset block */}
            <div>
              <span className="block text-slate-400 text-xs font-sans mb-2 font-medium">Patient Profile Avatar Preset</span>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
                {PATIENT_AVATAR_PRESETS.map((pSet) => (
                  <button
                    key={pSet.label}
                    type="button"
                    onClick={() => {
                      setPatSelectedAvatar(pSet.url);
                      setPatCustomAvatar("");
                    }}
                    className={`p-2 rounded-xl border flex items-center gap-2 transition-all text-left ${
                      patSelectedAvatar === pSet.url && !patCustomAvatar
                        ? "bg-amber-500/10 border-amber-500/40 text-amber-300"
                        : "bg-slate-950/40 border-white/5 text-slate-400 hover:bg-slate-900"
                    }`}
                  >
                    <img src={pSet.url} className="w-7 h-7 rounded-lg object-cover" />
                    <span className="text-[10px] font-sans truncate">{pSet.label}</span>
                  </button>
                ))}
              </div>
              
              <div className="mt-3">
                <input
                  type="text"
                  placeholder="Or paste external avatar image URL..."
                  value={patCustomAvatar}
                  onChange={(e) => setPatCustomAvatar(e.target.value)}
                  className="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-600 focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:cursor-pointer shadow-lg active:scale-98 transition-all"
            >
              Add Patient Record & Generate HIPAA Entry
            </button>
          </form>
        )}

        {/* TABS: CREATE APPOINTMENT / ADM BOOKING */}
        {activeFormTab === "appointment" && (
          <form onSubmit={handleCreateAppointment} className="space-y-4">
            
            {patients.length === 0 || doctors.length === 0 ? (
              <div className="p-6 text-center border border-dashed border-slate-800 rounded-2xl text-slate-400 space-y-2">
                <p className="text-xs">
                  ⚠️ You must have at least **one Doctor** and **one Patient** registered in the database to schedule appointments.
                </p>
                <div className="flex justify-center gap-2 pt-2">
                  <button type="button" onClick={() => setActiveFormTab("doctor")} className="px-3 py-1.5 bg-teal-500/20 text-teal-300 hover:bg-teal-500/30 text-[11px] font-bold rounded-lg hover:cursor-pointer">
                    + Register Class Doctor
                  </button>
                  <button type="button" onClick={() => setActiveFormTab("patient")} className="px-3 py-1.5 bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 text-[11px] font-bold rounded-lg hover:cursor-pointer">
                    + Register Class Patient
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-400 text-xs font-sans mb-1.5 font-medium">1. Select Registered Patient</label>
                    <select
                      required
                      value={aptPatId}
                      onChange={(e) => setAptPatId(e.target.value)}
                      className="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-300 focus:outline-none"
                    >
                      <option value="">-- Select Patient Record --</option>
                      {patients.map(p => (
                        <option key={p.id} value={p.id}>
                          {p.name} (UID: {p.id.split("-")[1] || p.id} • {p.gender})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-400 text-xs font-sans mb-1.5 font-medium">2. Select Target Clinician</label>
                    <select
                      required
                      value={aptDocId}
                      onChange={(e) => setAptDocId(e.target.value)}
                      className="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-300 focus:outline-none"
                    >
                      <option value="">-- Select Specialist --</option>
                      {doctors.map(d => (
                        <option key={d.id} value={d.id}>
                          {d.name} ({d.specialty} • {d.department})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-slate-400 text-xs font-sans mb-1.5 font-medium">Booking Date</label>
                    <input
                      type="date"
                      required
                      value={aptDate}
                      onChange={(e) => setAptDate(e.target.value)}
                      className="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-300 focus:outline-none font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 text-xs font-sans mb-1.5 font-medium">Start Time</label>
                    <input
                      type="time"
                      required
                      value={aptTime}
                      onChange={(e) => setAptTime(e.target.value)}
                      className="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-300 focus:outline-none font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 text-xs font-sans mb-1.5 font-medium">Priority Level</label>
                    <select
                      value={aptPriority}
                      onChange={(e) => setAptPriority(e.target.value as any)}
                      className="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none"
                    >
                      <option value="Routine">Regular Routine</option>
                      <option value="Urgent">Urgent Review</option>
                      <option value="Emergency">🚨 EMERGENCY</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-400 text-xs font-sans mb-1.5 font-medium">Channel Type</label>
                    <select
                      value={aptType}
                      onChange={(e) => setAptType(e.target.value as any)}
                      className="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none"
                    >
                      <option value="In-Person">In-Person Consultation</option>
                      <option value="Telemedicine">Telemedicine Stream</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-slate-400 text-xs font-sans mb-1.5 font-medium">Clinical Consultation Reason</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Chronic joint inflammation assessment"
                    value={aptReason}
                    onChange={(e) => setAptReason(e.target.value)}
                    className="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-400 hover:to-indigo-500 text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:cursor-pointer shadow-lg active:scale-98 transition-all"
                >
                  Create & Dispense Scheduled Booking
                </button>
              </>
            )}
          </form>
        )}

      </div>

    </div>
  );
}
