import React, { useState } from 'react';
import { Copy, Check, ArrowRight, Terminal } from 'lucide-react';

const CTA = () => {
  const [copied, setCopied] = useState(false);
  const command = "npx buildora@latest init";

  const copyToClipboard = () => {
    navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="bg-white py-15 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Simple Centered Content */}
        <div className="text-center space-y-8">
          <h2 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter">
            Ready to <span className="text-blue-600">build?</span>
          </h2>
          
          <p className="text-xl text-slate-500 font-medium max-w-xl mx-auto">
            Zero configuration. No credit card. Just clean code delivered to your local environment instantly.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button className="w-full sm:w-auto px-10 py-4 bg-slate-900 text-white rounded-full font-bold text-lg hover:bg-blue-600 transition-all shadow-xl shadow-slate-200">
              Create Free Account
            </button>
            <button className="w-full sm:w-auto px-10 py-4 bg-white border border-slate-200 text-slate-900 rounded-full font-bold text-lg hover:bg-slate-50 transition-all">
              Talk to Sales
            </button>
          </div>

          {/* Minimalist Command Line */}
          <div className="mt-16 relative max-w-md mx-auto">
            <div className="flex items-center justify-between px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl group hover:border-blue-400 transition-colors">
              <div className="flex items-center gap-3 overflow-hidden">
                <Terminal size={18} className="text-slate-400 shrink-0" />
                <code className="text-sm font-mono text-slate-600 truncate">
                  {command}
                </code>
              </div>
              <button 
                onClick={copyToClipboard}
                className="ml-4 p-2 text-slate-400 hover:text-blue-600 transition-colors shrink-0"
              >
                {copied ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
              </button>
            </div>
            
            {/* Subtle nudge */}
            <p className="mt-4 text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 animate-pulse">
              Quick-start via CLI
            </p>
          </div>
        </div>

        {/* Minimal Footer Links */}
        {/* <div className="mt-32 pt-12 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-2xl font-black tracking-tighter text-slate-900">
            Buildora<span className="text-blue-600">.</span>
          </div>
          <div className="flex gap-10 text-sm font-bold text-slate-400">
            <a href="#" className="hover:text-slate-900 transition-colors">Docs</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Github</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Discord</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Privacy</a>
          </div>
        </div> */}
      </div>
    </section>
  );
};

export default CTA;