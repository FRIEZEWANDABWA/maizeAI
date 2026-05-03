"use client";

import { useState } from "react";
import Link from "next/link";
import knowledgeBase from "@/data/knowledge_base.json";

// Formatted disease names for display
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

export default function Library() {
  const [lang, setLang] = useState<"en" | "sw">("en");

  const diseases = Object.keys(knowledgeBase) as Array<keyof typeof knowledgeBase>;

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
            <Link href="/library" className="text-emerald-500">Knowledge Hub</Link>
            <Link href="/dashboard" className="hover:text-emerald-500 transition-colors">Dashboard</Link>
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
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-slate-900 dark:text-white">
            {lang === "en" ? "Maize Disease Library" : "Maktaba ya Magonjwa ya Mahindi"}
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            {lang === "en" 
              ? "Explore our comprehensive database of maize diseases. Learn how to identify, treat, and prevent them to ensure maximum crop yield."
              : "Gundua kanzidata yetu ya magonjwa ya mahindi. Jifunze jinsi ya kuyatambua, kuyatibu, na kuyazuia ili kupata mavuno mengi."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {diseases.map((diseaseKey) => {
            const data = knowledgeBase[diseaseKey];
            const isHealthy = diseaseKey === "Healthy";
            
            return (
              <div key={diseaseKey} className="glass-panel p-8 hover:-translate-y-1 transition-transform duration-300">
                <div className="flex items-center justify-between mb-4">
                  <h2 className={`text-2xl font-black ${isHealthy ? 'text-emerald-500' : 'text-slate-800 dark:text-white'}`}>
                    {DISEASE_NAMES[lang][diseaseKey]}
                  </h2>
                  {!isHealthy && (
                    <span className="bg-red-100 text-red-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                      {lang === "en" ? "Pathogen" : "Ugonjwa"}
                    </span>
                  )}
                  {isHealthy && (
                    <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                      {lang === "en" ? "Optimal" : "Sawa"}
                    </span>
                  )}
                </div>

                <p className="text-slate-600 dark:text-slate-300 mb-6 italic text-sm leading-relaxed">
                  {data.description[lang]}
                </p>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">
                      {lang === "en" ? "Action & Treatment" : "Hatua & Matibabu"}
                    </h3>
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{data.action[lang]}</p>
                  </div>
                  
                  {!isHealthy && (
                    <>
                      <div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">
                          {lang === "en" ? "Chemical Intervention" : "Matumizi ya Dawa"}
                        </h3>
                        <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{data.chemical[lang]}</p>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">
                            {lang === "en" ? "Prevention" : "Kuzuia"}
                          </h3>
                          <p className="text-sm text-slate-700 dark:text-slate-300">{data.prevention[lang]}</p>
                        </div>
                        <div>
                          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">
                            {lang === "en" ? "How it Spreads" : "Jinsi Unavyoenea"}
                          </h3>
                          <p className="text-sm text-slate-700 dark:text-slate-300">{data.spread[lang]}</p>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
