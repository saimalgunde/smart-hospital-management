import React, { useRef, useState, useEffect } from "react";
import * as d3 from "d3";
import { Heart, Activity, Calendar, PlusCircle, Sparkles, TrendingUp, ShieldAlert } from "lucide-react";
import { Patient } from "../types";

export interface VitalRecord {
  month: string;      // e.g., "Jan", "Feb", "Mar", "Apr", "May", "Jun"
  heartRate: number;  // Beats per minute
  systolic: number;   // SYS mmHg
  diastolic: number;  // DIA mmHg
}

interface PatientVitalsTrendChartProps {
  patient: Patient;
  isDarkMode: boolean;
  onUpdateVitals?: (updatedVitals: VitalRecord[]) => void;
}

// Generate beautiful deterministic historical trends based on the Patient ID
function generateHistoryForPatient(id: string, age: number, gender: string): VitalRecord[] {
  // Simple seed hash code
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = id.charCodeAt(i) + ((hash << 5) - hash);
  }
  
  const seed = Math.abs(hash);
  const baseHR = 65 + (seed % 18); // Base Heart Rate (65-83)
  const baseSYS = 112 + (seed % 20) + (age > 45 ? 6 : 0); // Base Systolic (112-138)
  const baseDIA = 72 + (seed % 10) + (age > 45 ? 4 : 0); // Base Diastolic (72-86)

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  return months.map((m, idx) => {
    // Add realistic month-over-month noise/fluctuation
    const noiseHR = Math.sin(idx + seed) * 6;
    const noiseSYS = Math.cos(idx * 1.5 + seed) * 8;
    const noiseDIA = Math.sin(idx * 0.8 + seed) * 4;

    // Specialize trends based on medical condition indicators
    let heartRateModifier = 0;
    let sysModifier = 0;
    if (id === "PAT505") { // Arjun Rawat - Arrhythmia
      heartRateModifier = idx === 1 ? -15 : idx === 3 ? 18 : idx === 5 ? -10 : 2;
    }
    if (id === "PAT101") { // Rohan Mehta - Mild Hypertension
      sysModifier = idx === 0 ? 14 : idx === 1 ? 10 : idx === 4 ? 4 : -2;
    }

    return {
      month: m,
      heartRate: Math.round(baseHR + noiseHR + heartRateModifier),
      systolic: Math.round(baseSYS + noiseSYS + sysModifier),
      diastolic: Math.round(baseDIA + noiseDIA + (sysModifier * 0.6))
    };
  });
}

export default function PatientVitalsTrendChart({
  patient,
  isDarkMode,
  onUpdateVitals
}: PatientVitalsTrendChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  // Load patient vitals history
  const [vitalsList, setVitalsList] = useState<VitalRecord[]>([]);
  const [selectedMetric, setSelectedMetric] = useState<"heartRate" | "bloodPressure">("heartRate");
  const [width, setWidth] = useState(320);

  // Input states for adding a new clinical checkup vital entry
  const [showAddForm, setShowAddForm] = useState(false);
  const [newMonth, setNewMonth] = useState("Jul");
  const [newHR, setNewHR] = useState("72");
  const [newSYS, setNewSYS] = useState("120");
  const [newDIA, setNewDIA] = useState("80");

  // Local storage state keys bound to Patient ID to preserve added logs
  useEffect(() => {
    const saved = localStorage.getItem(`swastha_vitals_${patient.id}`);
    if (saved) {
      try {
        setVitalsList(JSON.parse(saved));
      } catch (e) {
        const fallback = generateHistoryForPatient(patient.id, patient.age, patient.gender);
        setVitalsList(fallback);
      }
    } else {
      const initial = generateHistoryForPatient(patient.id, patient.age, patient.gender);
      setVitalsList(initial);
    }
  }, [patient.id, patient.age, patient.gender]);

  // Save changes locally and notify parent
  const persistVitalsChange = (updated: VitalRecord[]) => {
    setVitalsList(updated);
    localStorage.setItem(`swastha_vitals_${patient.id}`, JSON.stringify(updated));
    if (onUpdateVitals) {
      onUpdateVitals(updated);
    }
  };

  // Keep track of parent container sizing
  useEffect(() => {
    if (!containerRef.current) return;
    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        if (entry.contentRect.width) {
          // Provide margin buffers
          setWidth(Math.max(260, entry.contentRect.width - 12));
        }
      }
    });
    resizeObserver.observe(containerRef.current);
    
    // Initial measure
    setWidth(Math.max(260, containerRef.current.clientWidth - 12));

    return () => resizeObserver.disconnect();
  }, []);

  const height = 150;
  const margin = { top: 12, right: 15, bottom: 22, left: 32 };

  // D3 Area/Line Plotting Logic
  useEffect(() => {
    if (!svgRef.current || vitalsList.length === 0) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove(); // Clear previous layouts

    const graphWidth = width - margin.left - margin.right;
    const graphHeight = height - margin.top - margin.bottom;

    // 1. Create Scales
    const xScale = d3.scalePoint()
      .domain(vitalsList.map(d => d.month))
      .range([0, graphWidth]);

    let yScaleMin = 40;
    let yScaleMax = 120;

    if (selectedMetric === "heartRate") {
      const hrValues = vitalsList.map(v => v.heartRate);
      yScaleMin = Math.max(30, Math.min(...hrValues) - 15);
      yScaleMax = Math.min(220, Math.max(...hrValues) + 15);
    } else {
      const allBP = vitalsList.flatMap(v => [v.systolic, v.diastolic]);
      yScaleMin = Math.max(30, Math.min(...allBP) - 15);
      yScaleMax = Math.min(200, Math.max(...allBP) + 15);
    }

    const yScale = d3.scaleLinear()
      .domain([yScaleMin, yScaleMax])
      .range([graphHeight, 0]);

    // 2. Main Graph Group
    const g = svg.append("g")
      .attr("transform", `translate(${margin.left}, ${margin.top})`);

    // 3. Grid Lines
    const yTicks = 4;
    g.append("g")
      .attr("class", "grid-lines opacity-10")
      .call(d3.axisLeft(yScale)
        .ticks(yTicks)
        .tickSize(-graphWidth)
        .tickFormat(() => "")
      )
      .selectAll(".tick line")
      .attr("stroke", isDarkMode ? "#ffffff" : "#0f172a")
      .attr("stroke-dasharray", "3,3");

    // 4. Render Axes
    const xAxis = d3.axisBottom(xScale).tickSize(3);
    const yAxis = d3.axisLeft(yScale).ticks(yTicks).tickSize(3);

    // X-Axis UI styling
    g.append("g")
      .attr("transform", `translate(0, ${graphHeight})`)
      .call(xAxis)
      .attr("color", isDarkMode ? "#475569" : "#94a3b8")
      .selectAll("text")
      .attr("class", "font-mono font-bold text-[9px]")
      .attr("fill", isDarkMode ? "#94a3b8" : "#475569");

    // Y-Axis UI styling
    g.append("g")
      .call(yAxis)
      .attr("color", isDarkMode ? "#475569" : "#94a3b8")
      .selectAll("text")
      .attr("class", "font-mono font-bold text-[9px]")
      .attr("fill", isDarkMode ? "#94a3b8" : "#475569");

    // Definition filters for visual gradient fills
    const defs = svg.append("defs");

    if (selectedMetric === "heartRate") {
      // HEART RATE: Single Area + Line
      const hrGradient = defs.append("linearGradient")
        .attr("id", "hr-area-grad")
        .attr("x1", "0%").attr("y1", "0%")
        .attr("x2", "0%").attr("y2", "100%");

      hrGradient.append("stop")
        .attr("offset", "0%")
        .attr("stop-color", "#ec4899") // bright pink
        .attr("stop-opacity", 0.4);

      hrGradient.append("stop")
        .attr("offset", "100%")
        .attr("stop-color", "#ec4899")
        .attr("stop-opacity", 0);

      // Area generator
      const hrArea = d3.area<VitalRecord>()
        .x(d => xScale(d.month) || 0)
        .y0(graphHeight)
        .y1(d => yScale(d.heartRate))
        .curve(d3.curveMonotoneX);

      // Area path
      g.append("path")
        .datum(vitalsList)
        .attr("d", hrArea)
        .attr("fill", "url(#hr-area-grad)");

      // Line path
      const hrLine = d3.line<VitalRecord>()
        .x(d => xScale(d.month) || 0)
        .y(d => yScale(d.heartRate))
        .curve(d3.curveMonotoneX);

      g.append("path")
        .datum(vitalsList)
        .attr("d", hrLine)
        .attr("fill", "none")
        .attr("stroke", "#ec4899")
        .attr("stroke-width", 2.2);

      // Circles for data points
      g.selectAll(".data-dot")
        .data(vitalsList)
        .enter()
        .append("circle")
        .attr("class", "data-dot")
        .attr("cx", (d: any) => xScale(d.month) || 0)
        .attr("cy", (d: any) => yScale(d.heartRate))
        .attr("r", 3.5)
        .attr("fill", isDarkMode ? "#090d16" : "#ffffff")
        .attr("stroke", "#ec4899")
        .attr("stroke-width", 1.8);

      // Add a nice pulsing dot effect on the latest/newest data point
      const latest = vitalsList[vitalsList.length - 1];
      if (latest) {
        g.append("circle")
          .attr("cx", xScale(latest.month) || 0)
          .attr("cy", yScale(latest.heartRate))
          .attr("r", 7)
          .attr("fill", "none")
          .attr("stroke", "#ec4899")
          .attr("stroke-width", 1.2)
          .attr("class", "animate-ping")
          .style("transform-origin", `${(xScale(latest.month) || 0) + margin.left}px ${(yScale(latest.heartRate)) + margin.top}px`);
      }

    } else {
      // BLOOD PRESSURE: Dual overlapping curves (Systolic vs Diastolic)
      // SYS gradient (Teal)
      const sysGrad = defs.append("linearGradient")
        .attr("id", "sys-area-grad")
        .attr("x1", "0%").attr("y1", "0%")
        .attr("x2", "0%").attr("y2", "100%");
      sysGrad.append("stop").attr("offset", "0%").attr("stop-color", "#14b8a6").attr("stop-opacity", 0.3);
      sysGrad.append("stop").attr("offset", "100%").attr("stop-color", "#14b8a6").attr("stop-opacity", 0);

      // DIA gradient (Indigo)
      const diaGrad = defs.append("linearGradient")
        .attr("id", "dia-area-grad")
        .attr("x1", "0%").attr("y1", "0%")
        .attr("x2", "0%").attr("y2", "100%");
      diaGrad.append("stop").attr("offset", "0%").attr("stop-color", "#3b82f6").attr("stop-opacity", 0.2);
      diaGrad.append("stop").attr("offset", "100%").attr("stop-color", "#3b82f6").attr("stop-opacity", 0);

      // Area generators
      const sysArea = d3.area<VitalRecord>()
        .x(d => xScale(d.month) || 0)
        .y0(graphHeight)
        .y1(d => yScale(d.systolic))
        .curve(d3.curveMonotoneX);

      const diaArea = d3.area<VitalRecord>()
        .x(d => xScale(d.month) || 0)
        .y0(graphHeight)
        .y1(d => yScale(d.diastolic))
        .curve(d3.curveMonotoneX);

      // Draw areas
      g.append("path").datum(vitalsList).attr("d", sysArea).attr("fill", "url(#sys-area-grad)");
      g.append("path").datum(vitalsList).attr("d", diaArea).attr("fill", "url(#dia-area-grad)");

      // Lines
      const sysLine = d3.line<VitalRecord>().x(d => xScale(d.month) || 0).y(d => yScale(d.systolic)).curve(d3.curveMonotoneX);
      const diaLine = d3.line<VitalRecord>().x(d => xScale(d.month) || 0).y(d => yScale(d.diastolic)).curve(d3.curveMonotoneX);

      g.append("path").datum(vitalsList).attr("d", sysLine).attr("fill", "none").attr("stroke", "#14b8a6").attr("stroke-width", 2);
      g.append("path").datum(vitalsList).attr("d", diaLine).attr("fill", "none").attr("stroke", "#3b82f6").attr("stroke-width", 2);

      // Systolic points
      g.selectAll(".sys-dot")
        .data(vitalsList)
        .enter()
        .append("circle")
        .attr("class", "sys-dot")
        .attr("cx", (d: any) => xScale(d.month) || 0)
        .attr("cy", (d: any) => yScale(d.systolic))
        .attr("r", 3)
        .attr("fill", isDarkMode ? "#090d16" : "#ffffff")
        .attr("stroke", "#14b8a6")
        .attr("stroke-width", 1.5);

      // Diastolic points
      g.selectAll(".dia-dot")
        .data(vitalsList)
        .enter()
        .append("circle")
        .attr("class", "dia-dot")
        .attr("cx", (d: any) => xScale(d.month) || 0)
        .attr("cy", (d: any) => yScale(d.diastolic))
        .attr("r", 3)
        .attr("fill", isDarkMode ? "#090d16" : "#ffffff")
        .attr("stroke", "#3b82f6")
        .attr("stroke-width", 1.5);
    }

    // 5. Draw interactive tooltips on mouseover using simple overlay
    const overlay = g.append("rect")
      .attr("width", graphWidth)
      .attr("height", graphHeight)
      .attr("fill", "none")
      .attr("pointer-events", "all");

    // Cursor vertical guide element
    const rule = g.append("line")
      .attr("stroke", isDarkMode ? "rgba(255,255,255,0.15)" : "rgba(15,23,42,0.15)")
      .attr("stroke-dasharray", "4,4")
      .attr("y1", 0)
      .attr("y2", graphHeight)
      .style("display", "none");

    const textGroup = g.append("g")
      .style("display", "none");

    textGroup.append("rect")
      .attr("rx", 5)
      .attr("ry", 5)
      .attr("fill", isDarkMode ? "#0f172a" : "#ffffff")
      .attr("stroke", isDarkMode ? "#334155" : "#cbd5e1")
      .attr("stroke-width", 1)
      .attr("height", 32)
      .attr("width", 72);

    const tooltipText = textGroup.append("text")
      .attr("fill", isDarkMode ? "#f8fafc" : "#0f172a")
      .attr("font-size", "10px")
      .attr("font-family", "Courier, monospace")
      .attr("font-weight", "bold")
      .attr("text-anchor", "middle")
      .attr("x", 36)
      .attr("y", 19);

    overlay
      .on("mousemove", (event) => {
        const [mx] = d3.pointer(event);
        
        // Find nearest point
        const domain = vitalsList.map(v => v.month);
        const step = graphWidth / (domain.length - 1 || 1);
        const index = Math.min(domain.length - 1, Math.max(0, Math.round(mx / step)));
        const d = vitalsList[index];

        if (d) {
          const cx = index * step;
          rule.attr("x1", cx).attr("x2", cx).style("display", "block");
          
          let tipVal = `${d.heartRate} bpm`;
          let targetY = yScale(d.heartRate);

          if (selectedMetric === "bloodPressure") {
            tipVal = `${d.systolic}/${d.diastolic}`;
            targetY = yScale(d.systolic);
          }

          tooltipText.text(tipVal);

          // Place text bubble cleanly
          const textX = Math.min(graphWidth - 76, Math.max(4, cx - 36));
          const textY = Math.max(5, targetY - 38);
          textGroup.attr("transform", `translate(${textX}, ${textY})`).style("display", "block");
        }
      })
      .on("mouseleave", () => {
        rule.style("display", "none");
        textGroup.style("display", "none");
      });

  }, [vitalsList, selectedMetric, width, isDarkMode]);

  // Handler: Form Submission to Add a Custom Data Point
  const handleAddVitals = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMonth.trim()) return;

    const hr = parseInt(newHR) || 72;
    const sys = parseInt(newSYS) || 120;
    const dia = parseInt(newDIA) || 80;

    // Check if duplicate month exists to avoid graphing overlaps
    const existIdx = vitalsList.findIndex(v => v.month.toLowerCase() === newMonth.trim().toLowerCase());
    let updated = [...vitalsList];

    if (existIdx >= 0) {
      updated[existIdx] = { month: newMonth.trim(), heartRate: hr, systolic: sys, diastolic: dia };
    } else {
      updated.push({ month: newMonth.trim(), heartRate: hr, systolic: sys, diastolic: dia });
      // Keep viewport tidy at maximum 10 points
      if (updated.length > 10) {
        updated.shift();
      }
    }

    persistVitalsChange(updated);
    
    // Clear & flip state
    setNewMonth("");
    setShowAddForm(false);
  };

  const currentVitals = vitalsList[vitalsList.length - 1] || { heartRate: 72, systolic: 120, diastolic: 80 };

  return (
    <div 
      ref={containerRef} 
      className={`p-4 rounded-2xl border transition-all ${
        isDarkMode ? "bg-slate-900/60 border-white/5 text-slate-300" : "bg-slate-50 border-slate-200 text-slate-700 shadow-inner"
      }`}
    >
      {/* Block Header */}
      <div className="flex items-center justify-between gap-1 mb-3.5 pb-2.5 border-b border-slate-800/40">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-pink-500 animate-pulse" />
          <span className={`text-[11px] font-sans font-bold uppercase tracking-wider ${isDarkMode ? "text-slate-200" : "text-slate-800"}`}>
            Vitals History & Trends
          </span>
        </div>

        {/* Diagnostic Toggle Tabs */}
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedMetric("heartRate")}
            className={`px-2 py-1 rounded-lg text-[9px] font-bold transition-all hover:cursor-pointer flex items-center gap-1 ${
              selectedMetric === "heartRate"
                ? "bg-pink-500/15 text-pink-400 border border-pink-500/20"
                : "text-slate-400 hover:text-slate-300"
            }`}
          >
            <Heart className="w-3 h-3 text-pink-400" />
            HR
          </button>
          <button
            type="button"
            onClick={() => setSelectedMetric("bloodPressure")}
            className={`px-2 py-1 rounded-lg text-[9px] font-bold transition-all hover:cursor-pointer flex items-center gap-1 ${
              selectedMetric === "bloodPressure"
                ? "bg-teal-500/15 text-teal-400 border border-teal-500/25"
                : "text-slate-400 hover:text-slate-300"
            }`}
          >
            <TrendingUp className="w-3 h-3 text-teal-400" />
            BP
          </button>
        </div>
      </div>

      {/* Mini Highlight Boxes */}
      <div className="grid grid-cols-2 gap-3 mb-3">
        <div className={`p-2 rounded-xl text-center border ${isDarkMode ? "bg-slate-950/40 border-white/5" : "bg-white border-slate-200/60 shadow-xs"}`}>
          <span className="text-[8px] text-slate-500 uppercase tracking-widest font-bold block">Heart Rate</span>
          <span className="text-sm font-black font-mono text-pink-400 flex items-center justify-center gap-1 mt-0.5">
            <Heart className="w-3 h-3 fill-pink-500 text-pink-500 animate-bounce" />
            {currentVitals.heartRate} <span className="text-[8px] font-normal text-slate-500 font-sans">bpm</span>
          </span>
          <span className="text-[7.5px] text-slate-500 block mt-0.5 leading-none">Resting Range: Normal</span>
        </div>

        <div className={`p-2 rounded-xl text-center border ${isDarkMode ? "bg-slate-950/40 border-white/5" : "bg-white border-slate-200/60 shadow-xs"}`}>
          <span className="text-[8px] text-slate-500 uppercase tracking-widest font-bold block">Blood Pressure</span>
          <span className="text-sm font-black font-mono text-teal-400 flex items-center justify-center gap-0.5 mt-0.5">
            {currentVitals.systolic}/{currentVitals.diastolic} <span className="text-[8px] font-normal text-slate-500 font-sans">mmHg</span>
          </span>
          <span className="text-[7.5px] text-slate-500 block mt-0.5 leading-none">Category: Optimal</span>
        </div>
      </div>

      {/* Actual SVG Line Chart Container */}
      <div className="relative overflow-visible">
        <svg 
          ref={svgRef} 
          width={width} 
          height={height} 
          className="mx-auto block overflow-visible"
        />
      </div>

      {/* Dynamic vital input logger toggle */}
      <div className="mt-3.5 border-t border-slate-800/40 pt-3">
        {!showAddForm ? (
          <button
            type="button"
            onClick={() => {
              // Guess the next logical month name
              const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
              const lastMo = vitalsList[vitalsList.length - 1]?.month || "Jun";
              const idx = (months.indexOf(lastMo) + 1) % 12;
              setNewMonth(months[idx]);
              setShowAddForm(true);
            }}
            className="w-full py-1.5 rounded-lg border border-teal-500/25 bg-teal-500/5 hover:bg-teal-500/10 text-[10px] text-teal-400 font-bold flex items-center justify-center gap-1 hover:cursor-pointer transition-all active:scale-[0.99]"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            Key In New Checkup Vitals
          </button>
        ) : (
          <form onSubmit={handleAddVitals} className="space-y-2.5 p-2 bg-slate-950/40 rounded-xl border border-white/5">
            <div className="flex items-center justify-between border-b border-white/5 pb-1">
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                <Sparkles className="w-2.5 h-2.5 text-teal-400" />
                Vitals Logger Form
              </span>
              <button
                type="button"
                className="text-[9px] text-slate-500 hover:text-slate-300 font-bold"
                onClick={() => setShowAddForm(false)}
              >
                Cancel
              </button>
            </div>

            <div className="grid grid-cols-4 gap-1.5">
              <div>
                <label className="block text-[8px] text-slate-500 font-semibold mb-0.5">Month</label>
                <input
                  type="text"
                  required
                  placeholder="Jul"
                  value={newMonth}
                  onChange={(e) => setNewMonth(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded px-1.5 py-0.5 text-[10px] text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[8px] text-slate-500 font-semibold mb-0.5">HR bpm</label>
                <input
                  type="number"
                  required
                  placeholder="72"
                  value={newHR}
                  onChange={(e) => setNewHR(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded px-1.5 py-0.5 text-[10px] text-white focus:outline-none font-mono"
                />
              </div>

              <div>
                <label className="block text-[8px] text-slate-500 font-semibold mb-0.5">SYS mmHg</label>
                <input
                  type="number"
                  required
                  placeholder="120"
                  value={newSYS}
                  onChange={(e) => setNewSYS(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded px-1.5 py-0.5 text-[10px] text-white focus:outline-none font-mono"
                />
              </div>

              <div>
                <label className="block text-[8px] text-slate-500 font-semibold mb-0.5">DIA mmHg</label>
                <input
                  type="number"
                  required
                  placeholder="80"
                  value={newDIA}
                  onChange={(e) => setNewDIA(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded px-1.5 py-0.5 text-[10px] text-white focus:outline-none font-mono"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-1 bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-400 hover:to-blue-500 rounded text-[9px] text-white font-bold uppercase tracking-wider hover:cursor-pointer shadow-md transition-all"
            >
              Log Entry (Render Chart)
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
