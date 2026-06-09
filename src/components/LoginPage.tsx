import React, { useState, FormEvent } from "react";
import { 
  ShieldCheck, 
  UserCheck, 
  Stethoscope, 
  BriefcaseMedical, 
  Key, 
  Activity, 
  Sparkles, 
  ArrowRight, 
  Search, 
  Grid, 
  Unlock, 
  Eye, 
  UserPlus
} from "lucide-react";
import { Doctor, Patient } from "../types";

interface LoginPageProps {
  onLogin: (role: "patient" | "doctor" | "admin", userId: string) => void;
  onRegisterPatient: (newPatient: Patient) => void;
  language: "en" | "hi" | "mr";
  setLanguage: (lang: "en" | "hi" | "mr") => void;
  doctors?: Doctor[];
  patients?: Patient[];
}

export function LoginPage({ 
  onLogin, 
  onRegisterPatient,
  language, 
  setLanguage, 
  doctors = [], 
  patients = [] 
}: LoginPageProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"patient" | "doctor" | "admin">("admin");
  const [errorMess, setErrorMess] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showRegistry, setShowRegistry] = useState(false);
  const [registrySearch, setRegistrySearch] = useState("");

  // Patient Registration form state fields
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [newPatName, setNewPatName] = useState("");
  const [newPatAge, setNewPatAge] = useState("");
  const [newPatGender, setNewPatGender] = useState("Male");
  const [newPatBlood, setNewPatBlood] = useState("O+");
  const [newPatPhone, setNewPatPhone] = useState("");
  const [newPatEmail, setNewPatEmail] = useState("");
  const [newPatConcern, setNewPatConcern] = useState("");

  // Indian login translations dictionary
  const t = (key: string): string => {
    const dict: Record<string, Record<"en" | "hi" | "mr", string>> = {
      tag: {
        en: "APEXCARE H.A.M.S. ENTERPRISE v4.0",
        hi: "एपेक्सकेयर हॉम्स एंटरप्राइज v4.0",
        mr: "एपेक्सकेअर हॅम्स एंटरप्राइझ v4.0",
      },
      desc: {
        en: "Next-generation hospital appointment workflows, clinic management, & AI diagnostics prediction console.",
        hi: "अगली पीढ़ी का अस्पताल अपॉइंटमेंट वर्कफ्लो, क्लिनिक प्रबंधन और एआई डायग्नोस्टिक्स भविष्यवाणी कंसोल।",
        mr: "पुढील पिढीचे रुग्णालय अपॉइंटमेंट वर्कफ्लो, क्लिनिक व्यवस्थापन आणि एआय डॅशबोर्ड अंदाज कन्सोल.",
      },
      selectRole: {
        en: "Credential Role Domain",
        hi: "क्रेडेंशियल क्रेडेंशियल फील्ड",
        mr: "क्रेडेंशियल्स प्रविष्ट वर्ग",
      },
      patient: {
        en: "Patient Portal",
        hi: "मरीज",
        mr: "रुग्ण",
      },
      doctor: {
        en: "Physician Terminal",
        hi: "चिकित्सक",
        mr: "डॉक्टर",
      },
      admin: {
        en: "Director Console",
        hi: "प्रशासक",
        mr: "प्रशासक",
      },
      usernameLabel: {
        en: "Healthcare ID / Registered Username",
        hi: "स्वास्थ्य सेवा आईडी / पंजीकृत उपयोगकर्ता",
        mr: "आरोग्य सेवा आयडी / नोंदणीकृत वापरकर्ता",
      },
      passwordLabel: {
        en: "Identity Security Passkey",
        hi: "पहचान सुरक्षा कुंजी",
        mr: "ओळख सुरक्षा की",
      },
      biometric: {
        en: "Biometric authentication active",
        hi: "बायोमेट्रिक संरक्षण सक्रिय",
        mr: "बायोमेट्रिक संरक्षण सक्रिय",
      },
      forgot: {
        en: "Need assistance?",
        hi: "मदद की ज़रूरत है?",
        mr: "मदत हवी आहे का?",
      },
      accessBtn: {
        en: "Verify & Launch Security Deck",
        hi: "सुरक्षा डेक में प्रवेश करें",
        mr: "सुरक्षा डेकमध्ये प्रवेश करा",
      },
      synthesizing: {
        en: "Synthesizing secure dashboard...",
        hi: "डैशबोर्ड संकलित किया जा रहा है...",
        mr: "डॅशबोर्ड तयार केला जात आहे...",
      },
      footerMsg: {
        en: "Use the Assigned Role Registry below to explore certified accounts. Clinician performance is privileged for admins, and patient files are strictly restricted to assigned doctors.",
        hi: "सभी अनुभागों की सुरक्षा लागू है। रोगी की रिपोर्ट केवल उनके असाइन किए गए डॉक्टर को दिखाई देगी और डॉक्टरों का प्रदर्शन केवल एडमिन को दिखेगा।",
        mr: "सर्व विभागांची सुरक्षा लागू आहे. रुग्णाचा अहवाल केवळ त्यांच्या नियुक्त डॉक्टरला दिसेल आणि डॉक्टरांची कामगिरी केवळ ॲडमिनला दिसेल.",
      }
    };
    return dict[key]?.[language] || dict[key]?.["en"] || key;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!username.trim()) {
      setErrorMess("Please supply a valid Healthcare Identifier.");
      return;
    }
    setIsLoading(true);
    setErrorMess("");

    // Look up username matching either exact ID or partial name
    setTimeout(() => {
      setIsLoading(false);
      const input = username.trim().toLowerCase();

      if (role === "admin") {
        if (input === "admin" || input === "sys-admin" || input.includes("admin") || input === "adm001") {
          onLogin("admin", "ADM001");
        } else {
          onLogin("admin", username.trim().toUpperCase());
        }
      } else if (role === "doctor") {
        // Look up doctor in loaded registry
        const matched = doctors.find(
          d => d.id.toLowerCase() === input || d.name.toLowerCase().includes(input)
        );
        if (matched) {
          onLogin("doctor", matched.id);
        } else {
          // Allow fallbacks or typing names
          onLogin("doctor", username.trim().toUpperCase());
        }
      } else {
        // Patient lookup
        const matched = patients.find(
          p => 
            p.id.toLowerCase() === input || 
            p.email.toLowerCase() === input ||
            p.name.toLowerCase().includes(input)
        );
        if (matched) {
          onLogin("patient", matched.id);
        } else {
          onLogin("patient", username.trim().toUpperCase());
        }
      }
    }, 850);
  };

  const handleRegisterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newPatName.trim()) {
      setErrorMess("Please supply a valid patient name.");
      return;
    }
    const ageNum = parseInt(newPatAge, 10);
    if (isNaN(ageNum) || ageNum <= 0) {
      setErrorMess("Please enter a valid age.");
      return;
    }

    setIsLoading(true);
    setErrorMess("");

    // Simulate creation delays
    setTimeout(() => {
      setIsLoading(false);
      const nextId = "PAT" + (100 + patients.length + 1);

      const newPatient: Patient = {
        id: nextId,
        name: newPatName.trim(),
        age: ageNum,
        gender: newPatGender,
        bloodGroup: newPatBlood,
        phone: newPatPhone.trim() || "+91 94452 78310",
        email: newPatEmail.trim() || `${newPatName.trim().toLowerCase().replace(/\s+/g, "")}@swastha.org`,
        avatar: `https://images.unsplash.com/photo-${[
          "1544005313-94ddf0286df2",
          "1507003211169-0a1dd7228f2d",
          "1494790108377-be9c29b29330",
          "1500648767791-00dcc994a43e"
        ][Math.floor(Math.random() * 4)]}?auto=format&fit=crop&q=80&w=150`,
        medicalHistory: [
          newPatConcern.trim() ? `Complaint at Registration: ${newPatConcern.trim()}` : "No medical complaints noted at registration.",
          "Patient record established with clinical biometric logging."
        ],
        lastVisit: new Date().toISOString().split("T")[0],
        status: "Active"
      };

      onRegisterPatient(newPatient);
      
      // Auto success notifications and redirect
      onLogin("patient", nextId);
    }, 950);
  };

  const handleQuickLogin = (selectedRole: "patient" | "doctor" | "admin", id: string, name: string) => {
    setRole(selectedRole);
    setUsername(id);
    setPassword("SECURE_TOKEN_" + id.toUpperCase());
    setIsLoading(true);
    setErrorMess("");
    
    setTimeout(() => {
      setIsLoading(false);
      onLogin(selectedRole, id);
    }, 600);
  };

  // Filter Registry items based on search input
  const filteredRegDoctors = doctors.filter(
    d => d.name.toLowerCase().includes(registrySearch.toLowerCase()) || 
         d.id.toLowerCase().includes(registrySearch.toLowerCase()) ||
         d.specialty.toLowerCase().includes(registrySearch.toLowerCase())
  );

  const filteredRegPatients = patients.filter(
    p => p.name.toLowerCase().includes(registrySearch.toLowerCase()) || 
         p.id.toLowerCase().includes(registrySearch.toLowerCase()) ||
         p.email.toLowerCase().includes(registrySearch.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 flex flex-col items-center justify-center relative p-6 overflow-y-auto font-sans">
      
      {/* Top Header Utilities */}
      <div className="absolute top-6 right-6 z-20 flex items-center gap-3">
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value as "en" | "hi" | "mr")}
          className="text-xs px-3.5 py-2 bg-slate-900/90 hover:bg-slate-800 text-white rounded-xl border border-white/10 font-bold focus:outline-none focus:ring-1 focus:ring-teal-400 cursor-pointer"
        >
          <option value="en">🇬🇧 English</option>
          <option value="hi">🇮🇳 हिन्दी (Hindi)</option>
          <option value="mr">🇮🇳 मराठी (Marathi)</option>
        </select>
      </div>

      {/* Background Orbs */}
      <div className="absolute top-1/4 left-1/4 w-[32rem] h-[32rem] bg-teal-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[32rem] h-[32rem] bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>

      {/* Main Brand Header */}
      <div className="mb-6 text-center relative z-10 max-w-sm">
        <div className="inline-flex items-center gap-2 mb-2 px-3 py-1 bg-white/5 border border-white/15 rounded-full text-teal-300 text-[10px] font-mono tracking-wider animate-pulse">
          <Activity className="w-3.5 h-3.5" />
          <span>{t("tag")}</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">
          Apex<span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-500 font-extrabold">Care</span> HAMS
        </h1>
        <p className="text-slate-400 text-xs mt-2 leading-relaxed">
          {t("desc")}
        </p>
      </div>

      {/* Standard Form Panel */}
      <div className="w-full max-w-md bg-slate-900/50 border border-white/10 rounded-2xl shadow-2xl p-6 backdrop-blur-xl relative z-10 space-y-5">
        
        {isRegisterMode ? (
          <div className="space-y-4">
            {/* Header / Brand */}
            <div className="flex items-center justify-between border-b border-white/5 pb-3">
              <div className="flex items-center gap-2">
                <UserPlus className="w-4 h-4 text-teal-400" />
                <h3 className="text-xs font-mono font-bold text-teal-300 uppercase tracking-wider">
                  New Patient Portal Registration
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsRegisterMode(false);
                  setErrorMess("");
                }}
                className="text-[10px] text-slate-400 hover:text-white px-2.5 py-1 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 transition-all hover:cursor-pointer"
              >
                ← Back to Login
              </button>
            </div>

            {/* Registration Form */}
            <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
              <div>
                <label className="block text-slate-400 text-[10px] font-mono tracking-wider uppercase mb-1">Full Legal Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ramesh Kumar"
                  value={newPatName}
                  onChange={(e) => setNewPatName(e.target.value)}
                  className="w-full bg-slate-950/60 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-teal-400 transition-all"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 text-[10px] font-mono tracking-wider uppercase mb-1">Age (Years) *</label>
                  <input
                    type="number"
                    required
                    min="1"
                    max="125"
                    placeholder="e.g. 45"
                    value={newPatAge}
                    onChange={(e) => setNewPatAge(e.target.value)}
                    className="w-full bg-slate-950/60 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-teal-400 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 text-[10px] font-mono tracking-wider uppercase mb-1">Gender *</label>
                  <select
                    value={newPatGender}
                    onChange={(e) => setNewPatGender(e.target.value)}
                    className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-teal-400 transition-all cursor-pointer"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 text-[10px] font-mono tracking-wider uppercase mb-1">Blood Group</label>
                  <select
                    value={newPatBlood}
                    onChange={(e) => setNewPatBlood(e.target.value)}
                    className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-teal-400 transition-all cursor-pointer"
                  >
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-400 text-[10px] font-mono tracking-wider uppercase mb-1">Mobile Phone *</label>
                  <input
                    type="text"
                    required
                    placeholder="+91 9XXXX XXXXX"
                    value={newPatPhone}
                    onChange={(e) => setNewPatPhone(e.target.value)}
                    className="w-full bg-slate-950/60 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-teal-400 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 text-[10px] font-mono tracking-wider uppercase mb-1">Email Address (Optional)</label>
                <input
                  type="email"
                  placeholder="ramesh@swastha.org"
                  value={newPatEmail}
                  onChange={(e) => setNewPatEmail(e.target.value)}
                  className="w-full bg-slate-950/60 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-teal-400 transition-all"
                />
              </div>

              <div>
                <label className="block text-slate-400 text-[10px] font-mono tracking-wider uppercase mb-1">Reason for consultation / Symptoms</label>
                <textarea
                  placeholder="e.g. High blood pressure or regular cardiovascular check-up..."
                  rows={2}
                  value={newPatConcern}
                  onChange={(e) => setNewPatConcern(e.target.value)}
                  className="w-full bg-slate-950/60 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-teal-400 transition-all resize-none"
                />
              </div>

              {errorMess && (
                <p className="text-red-400 text-xs font-semibold text-center">{errorMess}</p>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-2.5 bg-gradient-to-r from-teal-500 to-blue-600 text-white rounded-xl text-xs font-bold hover:scale-[1.01] active:scale-95 transition-all shadow-md flex items-center justify-center gap-2 hover:cursor-pointer disabled:opacity-50"
              >
                {isLoading ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-white/40 border-t-white rounded-full animate-spin"></span>
                    <span>Creating Clinical Healthcare ID...</span>
                  </>
                ) : (
                  <>
                    <span>Submit & Generate Healthcare ID</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        ) : (
          <>
            {/* Role Selector Tabs */}
            <div>
              <label className="block text-[10px] font-mono text-teal-400 uppercase tracking-widest mb-2.5 text-center sm:text-left">
                {t("selectRole")}
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setRole("patient");
                    setUsername("PAT202");
                  }}
                  className={`p-2.5 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all hover:cursor-pointer ${
                    role === "patient"
                      ? "bg-teal-500/15 text-teal-300 border-teal-500/40 shadow-sm"
                      : "bg-white/5 text-slate-400 border-white/5 hover:bg-white/10"
                  }`}
                >
                  <UserCheck className="w-4 h-4" />
                  <span className="text-[10px] font-medium font-sans">{t("patient")}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRole("doctor");
                    setUsername("DOC101");
                  }}
                  className={`p-2.5 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all hover:cursor-pointer ${
                    role === "doctor"
                      ? "bg-blue-500/15 text-blue-300 border-blue-500/40 shadow-sm"
                      : "bg-white/5 text-slate-400 border-white/5 hover:bg-white/10"
                  }`}
                >
                  <Stethoscope className="w-4 h-4" />
                  <span className="text-[10px] font-medium font-sans">{t("doctor")}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRole("admin");
                    setUsername("ADM001");
                  }}
                  className={`p-2.5 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all hover:cursor-pointer ${
                    role === "admin"
                      ? "bg-purple-500/15 text-purple-300 border-purple-500/40 shadow-sm"
                      : "bg-white/5 text-slate-400 border-white/5 hover:bg-white/10"
                  }`}
                >
                  <BriefcaseMedical className="w-4 h-4" />
                  <span className="text-[10px] font-medium font-sans">{t("admin")}</span>
                </button>
              </div>
            </div>

            {/* Input Form Fields */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-slate-400 text-xs font-sans mb-1.5 font-medium">{t("usernameLabel")}</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="e.g. DOC101 or PAT202"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 transition-all pl-10 font-mono"
                  />
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-teal-400 text-xs font-mono font-bold">UID</span>
                </div>
              </div>

              <div>
                <label className="block text-slate-400 text-xs font-sans mb-1.5 font-medium">{t("passwordLabel")}</label>
                <div className="relative">
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 transition-all pl-10"
                  />
                  <Key className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                </div>
              </div>

              {errorMess && (
                <p className="text-red-400 text-xs font-semibold text-center">{errorMess}</p>
              )}

              <div className="flex items-center justify-between text-[11px] text-slate-400">
                <label className="flex items-center gap-1.5 hover:cursor-pointer select-none">
                  <input type="checkbox" defaultChecked className="accent-teal-500 rounded text-slate-900 border-white/10" />
                  <span>{t("biometric")}</span>
                </label>
                <button 
                  type="button" 
                  onClick={() => {
                    alert("To log in to the Indian Swastha demo portal, you can input your registered Patient ID, or use pre-seeded provider credentials (such as clinician 'doc-1' to 'doc-6' or administrative credentials 'admin').");
                  }}
                  className="text-teal-400 hover:underline text-[10px]"
                >
                  {t("forgot")}
                </button>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 bg-gradient-to-r from-teal-500 via-blue-600 to-purple-600 text-white rounded-xl text-xs font-bold hover:scale-[1.01] active:scale-95 transition-all shadow-lg disabled:opacity-50 flex items-center justify-center gap-2 hover:cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin"></span>
                    <span>{t("synthesizing")}</span>
                  </>
                ) : (
                  <>
                    <span>{t("accessBtn")}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>

            <div className="text-center pt-2 border-t border-white/5">
              <span className="text-[11px] text-slate-400">New patient? </span>
              <button
                type="button"
                onClick={() => {
                  setIsRegisterMode(true);
                  setErrorMess("");
                }}
                className="text-teal-400 hover:underline text-[11px] font-bold hover:cursor-pointer"
              >
                Create an account
              </button>
            </div>
          </>
        )}



        <div className="text-center pb-1">
          <p className="text-[10px] text-slate-500 leading-normal max-w-xs mx-auto">
            {t("footerMsg")}
          </p>
        </div>
      </div>
    </div>
  );
}
