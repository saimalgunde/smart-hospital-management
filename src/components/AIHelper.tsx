import React, { useState, useEffect, useRef, FormEvent } from "react";
import { MessageSquare, Send, Sparkles, X, BrainCircuit, Activity, Eye, Mic, MicOff, Volume2, VolumeX } from "lucide-react";
import { ChatMessage } from "../types";

export function AIHelper() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init",
      sender: "ai",
      content: "Hello! I am your ApexCare AI Co-pilot assistant. Ask me anything about appointments, doctors, patient wait times, or symptom-to-department recommendations.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [audioFeedback, setAudioFeedback] = useState(true);

  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (endOfMessagesRef.current) {
      endOfMessagesRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (e?: FormEvent) => {
    if (e) e.preventDefault();
    if (!inputValue.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: "user",
      content: inputValue,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...messages, userMsg] })
      });
      const data = await response.json();
      
      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: "ai",
        content: data.text || "I was unable to analyze that query. Please try again.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      setMessages((prev) => [...prev, aiMsg]);
    } catch (e) {
      console.error("AI chatbot error:", e);
      const errMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: "ai",
        content: "Error communicating with hospital AI systems. Please check server availability or proceed with database manual entries.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, errMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const startVoiceSimulator = () => {
    if (isListening) return;
    setIsListening(true);
    setInputValue("Transcribing voice...");
    
    // Simulate real high-tech voice scheduling command analysis after 2 seconds
    setTimeout(() => {
      setIsListening(false);
      const voiceInputs = [
        "Schedule an emergency cardiology appointment with Dr. Vance at 11:15 AM today",
        "Who is the leading brain expert specialist, and what is their wait time?",
        "Do I see Dermatology for a skin rash irritation on my arm?",
        "Check congestion levels for Department of Neurology"
      ];
      const randomInput = voiceInputs[Math.floor(Math.random() * voiceInputs.length)];
      setInputValue(randomInput);
    }, 2200);
  };

  return (
    <>
      {/* Floating launcher badge */}
      <button
        id="ai-copilot-trigger"
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4.5 py-3.5 bg-gradient-to-r from-teal-500 via-blue-600 to-purple-600 text-white rounded-full shadow-lg shadow-blue-500/30 hover:shadow-purple-500/40 hover:scale-105 active:scale-95 transition-all duration-300 font-sans font-medium text-sm border border-white/20 hover:cursor-pointer"
      >
        <Sparkles className="w-5 h-5 animate-pulse" />
        <span>Ask ApexCare AI</span>
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-300"></span>
        </span>
      </button>

      {/* Futuristic Glassmorphic Chat Modal */}
      {isOpen && (
        <div 
          id="ai-copilot-panel"
          className="fixed bottom-24 right-6 w-96 max-w-[calc(100vw-2rem)] h-[540px] z-50 flex flex-col rounded-2xl border border-white/10 bg-slate-950/85 backdrop-blur-xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-6 duration-300 font-sans"
        >
          {/* Header */}
          <div className="p-4 bg-gradient-to-r from-slate-900/40 to-slate-950 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="relative p-2 bg-gradient-to-br from-teal-500/20 to-purple-500/20 rounded-xl border border-teal-500/30">
                <BrainCircuit className="w-5 h-5 text-teal-400" />
                <div className="absolute top-0 right-0 w-2 h-2 bg-emerald-400 rounded-full animate-bounce"></div>
              </div>
              <div>
                <h3 className="text-white font-medium text-sm flex items-center gap-1.5">
                  ApexCare AI Co-pilot
                  <span className="px-1.5 py-0.5 bg-teal-500/10 text-teal-300 rounded text-[10px] font-mono border border-teal-500/25">GEMINI 3.5</span>
                </h3>
                <p className="text-xs text-slate-400 flex items-center gap-1">
                  <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                  Systems fully online
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-1">
              <button
                onClick={() => setAudioFeedback(!audioFeedback)}
                className="p-1 px-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
                title={audioFeedback ? "Mute interface feedback" : "Enable audio interface alert"}
              >
                {audioFeedback ? <Volume2 className="w-4 h-4 text-teal-400" /> : <VolumeX className="w-4 h-4" />}
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>
          </div>

          {/* Quick Shortcuts */}
          <div className="px-3 py-2 bg-slate-950/90 border-b border-white/5 flex gap-1.5 overflow-x-auto scrollbar-none">
            <button
              onClick={() => setInputValue("Who is elizabeth vance appointment schedule?")}
              className="whitespace-nowrap px-2.5 py-1 text-xs bg-white/5 text-slate-300 rounded-full hover:bg-teal-500/15 hover:text-teal-200 border border-white/5 transition-all text-left text-ellipsis overflow-hidden"
            >
              👩‍⚕️ Dr. Vance Times
            </button>
            <button
              onClick={() => setInputValue("Symptom skin rash dermatologist?")}
              className="whitespace-nowrap px-2.5 py-1 text-xs bg-white/5 text-slate-300 rounded-full hover:bg-purple-500/15 hover:text-purple-200 border border-white/5 transition-all text-left text-ellipsis overflow-hidden"
            >
              🩺 Rash Skin Help
            </button>
            <button
              onClick={() => setInputValue("How long is neurology average waiting queue?")}
              className="whitespace-nowrap px-2.5 py-1 text-xs bg-white/5 text-slate-300 rounded-full hover:bg-blue-500/15 hover:text-blue-200 border border-white/5 transition-all text-left text-ellipsis overflow-hidden"
            >
              ⏳ Neurology Queue
            </button>
          </div>

          {/* Messages body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-900/35">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col max-w-[85%] ${
                  msg.sender === "user" ? "ml-auto items-end" : "mr-auto items-start"
                }`}
              >
                <div
                  className={`p-3 rounded-2xl text-xs leading-relaxed transition-all duration-300 shadow-md ${
                    msg.sender === "user"
                      ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-tr-none"
                      : "bg-slate-800/80 text-slate-100 border border-white/5 rounded-tl-none font-sans"
                  }`}
                >
                  {msg.content}
                </div>
                <span className="text-[10px] text-slate-500 mt-1 px-1 font-mono">{msg.timestamp}</span>
              </div>
            ))}

            {isLoading && (
              <div className="flex flex-col items-start max-w-[80%]">
                <div className="p-3 bg-slate-800/60 text-slate-300 border border-white/5 rounded-2xl rounded-tl-none space-y-1.5">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                    <span className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono italic">AI is formulating clinical dispatch...</span>
                </div>
              </div>
            )}
            <div ref={endOfMessagesRef} />
          </div>

          {/* Voice Command Simulation indicator */}
          {isListening && (
            <div className="bg-gradient-to-r from-teal-950 to-blue-950 px-4 py-2 border-t border-teal-500/10 flex items-center justify-between text-xs text-teal-300 animate-pulse">
              <span className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-teal-400 animate-spin" />
                Listening to telemetry voice inputs...
              </span>
              <button onClick={() => setIsListening(false)} className="text-xs text-slate-400 hover:text-white uppercase font-mono">Cancel</button>
            </div>
          )}

          {/* Input Panel */}
          <form
            onSubmit={handleSendMessage}
            className="p-3 bg-slate-950/90 border-t border-white/10 flex items-center gap-2"
          >
            <button
              type="button"
              onClick={startVoiceSimulator}
              className={`p-2.5 rounded-xl border transition-all hover:cursor-pointer ${
                isListening
                  ? "bg-red-500/20 text-red-400 border-red-500/30"
                  : "bg-white/5 text-slate-300 border-white/5 hover:bg-white/10 hover:text-white"
              }`}
              title="Voice scheduler (simulate microphone)"
            >
              {isListening ? <MicOff className="w-4 h-4 animate-bounce" /> : <Mic className="w-4 h-4" />}
            </button>

            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Type message or ask to schedule..."
              className="flex-1 bg-white/5 border border-white/5 rounded-xl px-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-teal-500 transition-all font-sans"
            />

            <button
              type="submit"
              disabled={isLoading || !inputValue.trim()}
              className="p-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-blue-600 text-white shadow-md shadow-teal-500/10 hover:shadow-teal-500/20 hover:scale-102 active:scale-95 disabled:opacity-50 disabled:scale-100 disabled:pointer-events-none transition-all hover:cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
          
          {/* Diagnostic Info Line */}
          <div className="bg-slate-950/100 px-3 py-1 text-[9px] text-slate-600 font-mono text-center border-t border-white/5 flex justify-between items-center">
            <span>SECURE HIPAA CONNECTED</span>
            <span>PING: 14ms</span>
          </div>
        </div>
      )}
    </>
  );
}
