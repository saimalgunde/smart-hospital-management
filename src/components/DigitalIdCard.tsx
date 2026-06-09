import React, { useState } from "react";
import { 
  ShieldCheck, 
  Copy, 
  Check, 
  Cpu, 
  Fingerprint, 
  Wifi, 
  FileCheck, 
  Hospital, 
  Tv, 
  HeartHandshake,
  QrCode
} from "lucide-react";

interface DigitalIdCardProps {
  user: {
    id: string;
    name: string;
    avatar?: string;
    role: "patient" | "doctor" | "admin";
    subtitle?: string; // special designation, specialty or department
    bloodGroup?: string;
    phone?: string;
    email?: string;
    additionalInfo?: string;
  };
}

export function DigitalIdCard({ user }: DigitalIdCardProps) {
  const [copied, setCopied] = useState(false);
  const [scanned, setScanned] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(user.id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const badgeColorMap = {
    patient: {
      bg: "from-[#0d2a1d] to-[#040d0a]",
      border: "border-emerald-500/30",
      accent: "text-emerald-400",
      pill: "bg-emerald-500/15 text-emerald-300 border-emerald-500/25",
      glow: "shadow-[0_0_20px_rgba(16,185,129,0.15)]",
      roleLabel: "PATIENT IDENTIFIER"
    },
    doctor: {
      bg: "from-[#0f1f3a] to-[#050b14]",
      border: "border-blue-500/30",
      accent: "text-blue-400",
      pill: "bg-blue-500/15 text-blue-300 border-blue-500/25",
      glow: "shadow-[0_0_20px_rgba(59,130,246,0.15)]",
      roleLabel: "LICENSED PHYSICIAN"
    },
    admin: {
      bg: "from-[#25103f] to-[#0c0514]",
      border: "border-purple-500/30",
      accent: "text-purple-400",
      pill: "bg-purple-500/15 text-purple-300 border-purple-500/25",
      glow: "shadow-[0_0_20px_rgba(168,85,247,0.15)]",
      roleLabel: "HOSPITAL CHIEF DECK"
    }
  };

  const style = badgeColorMap[user.role] || badgeColorMap.patient;

  return (
    <div className={`w-full max-w-sm mx-auto relative ${style.glow} rounded-2xl overflow-hidden transition-all duration-300 hover:scale-[1.01]`}>
      
      {/* Glossy Grid Background Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none"></div>
      
      {/* Metallic Chip Glow and Security Badge Texture */}
      <div className="absolute top-1/2 left-1/3 w-[150px] h-[150px] bg-sky-500/[0.03] rounded-full blur-2xl pointer-events-none"></div>

      {/* Actual Card Body */}
      <div className={`p-5 rounded-2xl border ${style.border} bg-gradient-to-br ${style.bg} relative z-10 text-white backdrop-blur-md`}>
        
        {/* Card Header */}
        <div className="flex justify-between items-start pb-3 border-b border-white/10 mb-4">
          <div>
            <div className="flex items-center gap-1.5">
              <Hospital className="w-3.5 h-3.5 text-teal-400" />
              <span className="text-[10px] uppercase font-mono font-black tracking-widest text-slate-100">
                APEXCARE SWASTHA
              </span>
            </div>
            <p className="text-[7.5px] font-mono text-slate-500 uppercase tracking-widest mt-0.5">
              Delhi NCR • Health Information System
            </p>
          </div>
          <div className="flex items-center gap-1">
            <Wifi className="w-3 h-3 text-slate-400 animate-pulse" />
            <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold ${style.pill}`}>
              {style.roleLabel}
            </span>
          </div>
        </div>

        {/* Card Mid: Avatar and Primary Details */}
        <div className="flex gap-4">
          {/* Avatar frame with modern circular border offset */}
          <div className="relative flex-shrink-0">
            <div className={`w-16 h-16 rounded-xl overflow-hidden border-2 ${user.role === 'admin' ? 'border-purple-400' : user.role === 'doctor' ? 'border-blue-400' : 'border-emerald-400'}`}>
              <img 
                src={user.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150"} 
                alt={user.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Holographic scanner active state indicator */}
            <div className="absolute -bottom-1.5 -right-1.5 bg-slate-900 border border-white/20 p-1 rounded-full shadow-lg">
              <Fingerprint className={`w-3 h-3 ${scanned ? "text-teal-400 animate-ping" : "text-slate-400"}`} />
            </div>
          </div>

          <div className="flex-1 space-y-1 min-w-0">
            <h3 className="text-sm font-black tracking-wide text-white font-sanstruncate leading-tight">
              {user.name}
            </h3>
            <p className={`text-[10px] font-semibold tracking-wider font-mono uppercase ${style.accent}`}>
              {user.subtitle || "Global Access Tier"}
            </p>

            {/* Simulated Smart chip */}
            <div className="flex items-center gap-2 pt-1">
              <div className="w-6 h-4.5 bg-gradient-to-r from-amber-400 to-amber-200 rounded-sm border border-amber-600/30 flex items-center justify-center relative overflow-hidden">
                <Cpu className="w-4 h-4 text-slate-900 stroke-[1.5]" />
                <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_2px,#d97706_2px)] bg-[size:4px_100%] opacity-20"></div>
              </div>
              <span className="text-[8px] text-slate-500 font-mono tracking-widest uppercase">
                Biometric Safe
              </span>
            </div>
          </div>
        </div>

        {/* Card Metadata Fields (Interactive list of credentials) */}
        <div className="grid grid-cols-2 gap-x-3 gap-y-2 mt-4 pt-3.5 border-t border-white/10 text-slate-300">
          <div>
            <span className="text-[7.5px] text-slate-500 block font-mono uppercase">Unified Access ID</span>
            <span className="text-[10.5px] font-black font-mono tracking-wider text-slate-200">
              {user.id}
            </span>
          </div>
          <div>
            <span className="text-[7.5px] text-slate-500 block font-mono uppercase flex items-center gap-0.5">
              <span>Security Status</span>
            </span>
            <span className="text-[9.5px] font-bold text-slate-200 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-teal-400" />
              VERIFIED OK
            </span>
          </div>

          {user.bloodGroup && (
            <div>
              <span className="text-[7.5px] text-slate-500 block font-mono uppercase">Blood Group</span>
              <span className="text-[10px] font-bold text-teal-300 font-mono">
                {user.bloodGroup}
              </span>
            </div>
          )}

          {user.phone && (
            <div className="col-span-1">
              <span className="text-[7.5px] text-slate-500 block font-mono uppercase">Emergency Contact</span>
              <span className="text-[9px] font-medium text-slate-200 font-mono truncate block">
                {user.phone}
              </span>
            </div>
          )}
          
          {!user.bloodGroup && user.email && (
            <div className="col-span-2">
              <span className="text-[7.5px] text-slate-500 block font-mono uppercase">Secure Mail</span>
              <span className="text-[9.5px] font-semibold text-slate-300 truncate block font-mono">
                {user.email}
              </span>
            </div>
          )}
        </div>

        {/* Dynamic Simulated CSS QR Code */}
        <div className="mt-4 p-2 bg-slate-950/80 border border-white/10 rounded-xl flex items-center justify-between gap-3">
          <div className="flex-1 space-y-0.5">
            <span className="text-[7px] text-teal-400 font-mono tracking-widest block uppercase">DECENTRALIZED ENCRYPTION</span>
            <p className="text-[9px] text-slate-400 leading-tight">
              Scan credentials block to relay clinic logs.
            </p>
          </div>
          <div 
            onClick={() => {
              setScanned(!scanned);
              setTimeout(() => setScanned(false), 1500);
            }} 
            className="w-10 h-10 bg-white p-1 rounded-sm flex items-center justify-center relative cursor-pointer active:scale-95 transition-transform"
            title="Click to simulate RFID/QR Scan"
          >
            <QrCode className="w-8 h-8 text-black" />
            {scanned && (
              <div className="absolute inset-0 bg-teal-500/80 rounded-sm flex items-center justify-center text-[8px] font-bold text-white uppercase tracking-wider animate-pulse">
                SCAN OK
              </div>
            )}
          </div>
        </div>

        {/* Card Footer Interactive Buttons */}
        <div className="flex gap-2 mt-4 pt-3 border-t border-white/5">
          <button
            type="button"
            onClick={handleCopy}
            className="flex-1 py-1 px-2.5 bg-white/5 hover:bg-white/10 rounded-lg text-[9px] font-bold flex items-center justify-center gap-1.5 transition-all outline-none border border-white/10 hover:cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-teal-400" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                <span>Copy Unified ID</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setScanned(true);
              setTimeout(() => {
                setScanned(false);
                alert(`Official Biometric Scan Triggered!\nCredentials Verified for ${user.name}\nSystem ID: ${user.id}`);
              }, 600);
            }}
            className={`px-3 py-1 bg-gradient-to-r ${user.role === 'admin' ? 'from-purple-600 to-indigo-600' : user.role === 'doctor' ? 'from-blue-600 to-teal-600' : 'from-emerald-600 to-teal-600'} hover:opacity-90 rounded-lg text-[9px] font-bold transition-all hover:cursor-pointer flex items-center gap-1 select-none`}
          >
            <span>Simulate NFC Triage</span>
          </button>
        </div>

      </div>
    </div>
  );
}
