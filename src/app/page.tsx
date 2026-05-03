"use client";

import { useState, useRef } from "react";
import Image from "next/image";

type PredictionResult = {
  success: boolean;
  disease?: string;
  class_id?: string;
  confidence?: number;
  severity?: string;
  severity_label?: string;
  action?: string;
  risk?: string;
  cost?: string;
  heatmap_url?: string;
  error?: string;
  message?: string;
};

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [lang, setLang] = useState("en");

  const scannerRef = useRef<HTMLDivElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const selected = e.target.files[0];
      setFile(selected);
      setPreviewUrl(URL.createObjectURL(selected));
      setResult(null);
    }
  };

  const resizeImage = (file: File): Promise<Blob> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new window.Image();
        img.src = event.target?.result as string;
        img.onload = () => {
          const canvas = document.createElement("canvas");
          const MAX_SIZE = 512;
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > MAX_SIZE) {
              height *= MAX_SIZE / width;
              width = MAX_SIZE;
            }
          } else {
            if (height > MAX_SIZE) {
              width *= MAX_SIZE / height;
              height = MAX_SIZE;
            }
          }
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          ctx?.drawImage(img, 0, 0, width, height);
          canvas.toBlob((blob) => {
            if (blob) resolve(blob);
            else reject(new Error("Canvas to Blob failed"));
          }, "image/jpeg", 0.9);
        };
      };
      reader.onerror = (error) => reject(error);
    });
  };

  const handleScan = async () => {
    if (!file) return;

    setLoading(true);
    setResult(null);

    try {
      const resizedBlob = await resizeImage(file);
      const formData = new FormData();
      formData.append("file", resizedBlob, file.name);
      formData.append("lang", lang);

      // Send to our secure Next.js Proxy instead of directly to Hugging Face
      const res = await fetch(`/api/scan`, {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      setResult(data);
    } catch (error) {
      console.error("Error calling API:", error);
      setResult({
        success: false,
        error: "network_error",
        message: "Failed to connect to the MaizeGuard AI engine. Make sure the backend is running.",
      });
    } finally {
      setLoading(false);
    }
  };

  const scrollToScanner = () => {
    scannerRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="flex min-h-screen flex-col items-center p-4 md:p-8 lg:p-12">
      {/* HEADER / NAV */}
      <nav className="w-full max-w-5xl flex justify-between items-center mb-16">
        <div className="flex items-center gap-6">
          <div className="text-2xl font-black tracking-tighter text-emerald-600">
            MaizeGuard<span className="text-slate-800 dark:text-slate-200">AI</span>
          </div>
          <div className="hidden md:flex gap-4 text-sm font-semibold text-slate-500">
            <a href="/" className="text-emerald-500">Scanner</a>
            <a href="/library" className="hover:text-emerald-500 transition-colors">Knowledge Hub</a>
            <a href="/dashboard" className="hover:text-emerald-500 transition-colors">Dashboard</a>
          </div>
        </div>
        <select 
          className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700 rounded-full px-4 py-1 text-sm font-medium outline-none cursor-pointer"
          value={lang}
          onChange={(e) => setLang(e.target.value)}
        >
          <option value="en">🇬🇧 English</option>
          <option value="sw">🇰🇪 Kiswahili</option>
        </select>
      </nav>

      {/* HERO SECTION */}
      <section className="w-full max-w-4xl text-center flex flex-col items-center mb-24 mt-8 animate-float">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-gradient-to-br from-slate-900 to-slate-500 dark:from-white dark:to-slate-400 bg-clip-text text-transparent">
          {lang === "en" ? "Precision AI for" : "AI Makini kwa"} <br/>
          <span className="text-emerald-500">{lang === "en" ? "Kenyan Farmers" : "Wakulima wa Kenya"}</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mb-10">
          {lang === "en" 
            ? "Protecting Kenya's Food Security. Instantly diagnose maize leaf diseases with 96% accuracy using our Explainable AI scanner."
            : "Kulinda Usalama wa Chakula Kenya. Tambua magonjwa ya majani ya mahindi mara moja kwa usahihi wa 96%."}
        </p>
        <button 
          onClick={scrollToScanner}
          className="glass-button px-8 py-4 rounded-full font-bold text-lg flex items-center gap-2"
        >
          {lang === "en" ? "Scan Your Crop" : "Changanua Zao Lako"}
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
        </button>
      </section>

      {/* SCANNER SECTION */}
      <section ref={scannerRef} className="w-full max-w-5xl glass-panel p-6 md:p-10 scroll-mt-24">
        <h2 className="text-3xl font-bold mb-8 text-center">
          {lang === "en" ? "AI Diagnostic Suite" : "Kichanganuzi cha AI"}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* LEFT: UPLOAD */}
          <div className="flex flex-col gap-6">
            <div className="border-2 border-dashed border-emerald-300 dark:border-emerald-800 rounded-3xl p-8 text-center hover:bg-emerald-50/50 dark:hover:bg-emerald-900/10 transition-colors relative cursor-pointer group">
              <input 
                type="file" 
                accept="image/jpeg, image/png"
                onChange={handleFileChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              />
              {previewUrl ? (
                <div className="relative w-full aspect-square rounded-xl overflow-hidden shadow-inner">
                  <Image src={previewUrl} alt="Preview" fill className="object-cover" />
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-emerald-600 dark:text-emerald-400">
                  <svg className="w-16 h-16 mb-4 opacity-50 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  <p className="font-semibold text-lg">{lang === "en" ? "Tap to Upload Leaf Photo" : "Gusa Kupakia Picha"}</p>
                  <p className="text-sm opacity-70 mt-2">JPG, PNG (max 5MB)</p>
                </div>
              )}
            </div>

            {previewUrl && (
              <button 
                onClick={handleScan}
                disabled={loading}
                className={`glass-button w-full py-4 rounded-2xl font-bold text-lg flex justify-center items-center gap-2 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                {loading ? (
                  <span className="animate-pulse">{lang === "en" ? "Processing..." : "Inachakata..."}</span>
                ) : (
                  lang === "en" ? "Analyze with ResNet50" : "Chambua na AI"
                )}
              </button>
            )}
          </div>

          {/* RIGHT: RESULTS */}
          <div className="flex flex-col h-full justify-center">
            {!result && !loading && (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 bg-slate-50/50 dark:bg-slate-900/50 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 text-center">
                <svg className="w-16 h-16 mb-4 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                <p>{lang === "en" ? "Upload an image and run the scanner to see the diagnosis here." : "Pakia picha uone matokeo hapa."}</p>
              </div>
            )}

            {loading && (
              <div className="h-full flex flex-col items-center justify-center text-emerald-600 space-y-6">
                <div className="w-16 h-16 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin"></div>
                <div className="text-center font-medium animate-pulse-soft">
                  <p className="text-lg">Analyzing plant cell structures...</p>
                  <p className="text-sm opacity-60">Running ResNet50 Matrix Multiplication</p>
                </div>
              </div>
            )}

            {result && !result.success && (
              <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 p-6 rounded-r-2xl">
                <h3 className="font-bold text-red-800 dark:text-red-400 text-lg mb-2">Error Processing Image</h3>
                <p className="text-red-700 dark:text-red-300">{result.message}</p>
              </div>
            )}

            {result && result.success && (
              <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                
                {/* Disease Card */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl shadow-sm">
                  <div className="flex justify-between items-start mb-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Diagnosis</p>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      result.severity === 'High' ? 'bg-red-100 text-red-700' : 
                      result.severity === 'Moderate' ? 'bg-amber-100 text-amber-700' : 
                      'bg-emerald-100 text-emerald-700'
                    }`}>
                      {result.severity_label}
                    </span>
                  </div>
                  <h3 className={`text-3xl font-black mb-4 ${result.class_id === 'Healthy' ? 'text-emerald-500' : 'text-red-500'}`}>
                    {result.disease}
                  </h3>
                  
                  <div className="mb-2">
                    <div className="flex justify-between text-sm font-medium mb-1">
                      <span>AI Confidence</span>
                      <span>{result.confidence}%</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${result.class_id === 'Healthy' ? 'bg-emerald-500' : 'bg-red-500'}`} 
                        style={{ width: `${result.confidence}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                {/* Action Card */}
                <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800/50 p-6 rounded-3xl shadow-sm">
                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2">Immediate Action</p>
                  <p className="font-semibold text-emerald-950 dark:text-emerald-100 text-lg leading-snug">
                    {result.action}
                  </p>
                </div>

                {/* Heatmap Viewer */}
                {result.heatmap_url && (
                  <div className="mt-2 bg-slate-900 rounded-3xl overflow-hidden relative aspect-video border border-slate-800">
                    <div className="absolute top-3 left-3 z-10 bg-black/60 backdrop-blur-md text-white text-xs font-mono px-3 py-1 rounded-full border border-white/10">
                      Explainable AI (Grad-CAM)
                    </div>
                    <Image src={result.heatmap_url} alt="Heatmap" fill className="object-cover" />
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

    </main>
  );
}
