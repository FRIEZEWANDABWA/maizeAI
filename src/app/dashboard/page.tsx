"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

// --- Mock Data Generators for Thesis Demo ---
const generateMockStats = () => {
  return {
    totalScans: 1248,
    avgConfidence: 94.2,
    diseaseBreakdown: [
      { id: "Gray_Leaf_Spot", count: 520, color: "bg-red-500" },
      { id: "Blight", count: 310, color: "bg-amber-500" },
      { id: "Common_Rust", count: 180, color: "bg-orange-500" },
      { id: "Healthy", count: 238, color: "bg-emerald-500" },
    ],
    recentScans: [
      { id: "SCAN-8921", disease: "Gray_Leaf_Spot", conf: 96.4, time: "2 mins ago", status: "Critical" },
      { id: "SCAN-8920", disease: "Healthy", conf: 99.1, time: "14 mins ago", status: "Optimal" },
      { id: "SCAN-8919", disease: "Blight", conf: 88.5, time: "1 hour ago", status: "Warning" },
      { id: "SCAN-8918", disease: "Common_Rust", conf: 92.0, time: "3 hours ago", status: "Warning" },
      { id: "SCAN-8917", disease: "Gray_Leaf_Spot", conf: 91.2, time: "5 hours ago", status: "Critical" },
    ]
  };
};

const DISEASE_NAMES: Record<string, Record<string, string>> = {
  "en": {
    "Blight":         "Northern Leaf Blight",
    "Common_Rust":    "Common Rust",
    "Gray_Leaf_Spot": "Gray Leaf Spot",
    "Healthy":        "Healthy Crop",
  },
  "sw": {
    "Blight":         "Blight ya Kaskazini",
    "Common_Rust":    "Kutu ya Kawaida",
    "Gray_Leaf_Spot": "Madoa ya Kijivu",
    "Healthy":        "Afya Njema",
  },
};

export default function Dashboard() {
  const [lang, setLang] = useState<"en" | "sw">("en");
  const [stats, setStats] = useState<ReturnType<typeof generateMockStats> | null>(null);

  useEffect(() => {
    // Simulate fetching data
    setStats(generateMockStats());
  }, []);

  if (!stats) return null;

  return (
    <main className="flex min-h-screen flex-col items-center p-4 md:p-8 lg:p-12">
      {/* HEADER / NAV */}
      <nav className="w-full max-w-5xl flex justify-between items-center mb-12">
        <div className="flex items-center gap-6">
          <div className="text-2xl font-black tracking-tighter text-emerald-600">
            MaizeGuard<span className="text-slate-800 dark:text-slate-200">AI</span>
          </div>
          <div className="hidden md:flex gap-4 text-sm font-semibold text-slate-500">
            <Link href="/" className="hover:text-emerald-500 transition-colors">Scanner</Link>
            <Link href="/library" className="hover:text-emerald-500 transition-colors">Knowledge Hub</Link>
            <Link href="/dashboard" className="text-emerald-500">Dashboard</Link>
          </div>
        </div>
        
        <select 
          className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700 rounded-full px-4 py-1 text-sm font-medium outline-none cursor-pointer"
          value={lang}
          onChange={(e) => setLang(e.target.value as "en" | "sw")}
        >
          <option value="en">🇬🇧 English</option>
          <option value="sw">🇰🇪 Kiswahili</option>
        </select>
      </nav>

      <section className="w-full max-w-5xl animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="mb-10">
          <h1 className="text-4xl font-extrabold tracking-tight mb-2 text-slate-900 dark:text-white">
            {lang === "en" ? "Agronomic Insights" : "Takwimu za Kilimo"}
          </h1>
          <p className="text-slate-500">
            {lang === "en" ? "Real-time telemetry and disease tracking across monitored regions." : "Ufuatiliaji wa magonjwa wa wakati halisi katika mikoa yote."}
          </p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="glass-panel p-6">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">
              {lang === "en" ? "Total Scans Logged" : "Jumla ya Picha Zilizopimwa"}
            </h3>
            <div className="text-5xl font-black text-emerald-600 dark:text-emerald-400">
              {stats.totalScans.toLocaleString()}
            </div>
            <p className="text-xs text-emerald-600 mt-2 font-medium bg-emerald-100 dark:bg-emerald-900/30 inline-block px-2 py-1 rounded-full">
              +12% {lang === "en" ? "this week" : "wiki hii"}
            </p>
          </div>

          <div className="glass-panel p-6">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">
              {lang === "en" ? "Average AI Confidence" : "Wastani wa Uhakika wa AI"}
            </h3>
            <div className="text-5xl font-black text-blue-600 dark:text-blue-400">
              {stats.avgConfidence}%
            </div>
            <p className="text-xs text-blue-600 mt-2 font-medium bg-blue-100 dark:bg-blue-900/30 inline-block px-2 py-1 rounded-full">
              ResNet50 Pipeline
            </p>
          </div>

          <div className="glass-panel p-6">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">
              {lang === "en" ? "Primary Threat" : "Tishio Kuu"}
            </h3>
            <div className="text-3xl font-black text-red-600 dark:text-red-400 leading-tight">
              {DISEASE_NAMES[lang]["Gray_Leaf_Spot"]}
            </div>
            <p className="text-xs text-red-600 mt-2 font-medium bg-red-100 dark:bg-red-900/30 inline-block px-2 py-1 rounded-full">
              {Math.round((520 / 1248) * 100)}% {lang === "en" ? "of all cases" : "ya kesi zote"}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Disease Breakdown */}
          <div className="lg:col-span-1 glass-panel p-6">
            <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-6">
              {lang === "en" ? "Disease Distribution" : "Usambazaji wa Magonjwa"}
            </h3>
            <div className="space-y-5">
              {stats.diseaseBreakdown.map((item) => {
                const percentage = Math.round((item.count / stats.totalScans) * 100);
                return (
                  <div key={item.id}>
                    <div className="flex justify-between text-sm font-semibold mb-1">
                      <span>{DISEASE_NAMES[lang][item.id]}</span>
                      <span>{percentage}%</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2.5">
                      <div className={`h-2.5 rounded-full ${item.color}`} style={{ width: `${percentage}%` }}></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recent Scans Table */}
          <div className="lg:col-span-2 glass-panel p-6 overflow-x-auto">
            <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-6">
              {lang === "en" ? "Live Telemetry Feed" : "Matukio ya Moja kwa Moja"}
            </h3>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-xs uppercase text-slate-400 border-b border-slate-200 dark:border-slate-800">
                  <th className="pb-3 font-semibold">ID</th>
                  <th className="pb-3 font-semibold">{lang === "en" ? "Diagnosis" : "Uchunguzi"}</th>
                  <th className="pb-3 font-semibold">{lang === "en" ? "Confidence" : "Uhakika"}</th>
                  <th className="pb-3 font-semibold">{lang === "en" ? "Status" : "Hali"}</th>
                  <th className="pb-3 font-semibold text-right">Time</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {stats.recentScans.map((scan, i) => (
                  <tr key={i} className="border-b border-slate-100 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                    <td className="py-4 font-mono text-xs text-slate-500">{scan.id}</td>
                    <td className="py-4 font-semibold">{DISEASE_NAMES[lang][scan.disease]}</td>
                    <td className="py-4">{scan.conf}%</td>
                    <td className="py-4">
                      <span className={`px-2 py-1 text-xs font-bold rounded-full ${
                        scan.status === 'Critical' ? 'bg-red-100 text-red-700' :
                        scan.status === 'Warning' ? 'bg-amber-100 text-amber-700' :
                        'bg-emerald-100 text-emerald-700'
                      }`}>
                        {scan.status}
                      </span>
                    </td>
                    <td className="py-4 text-right text-slate-500">{scan.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </section>
    </main>
  );
}
