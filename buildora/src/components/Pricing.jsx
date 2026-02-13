import React, { useState } from 'react';
import { Check, Zap, Globe, Shield, Terminal, MessageSquare, ArrowRight } from 'lucide-react';

const Pricing = () => {
  const [isAnnual, setIsAnnual] = useState(true);

  const plans = [
    {
      name: "Starter",
      price: isAnnual ? "0" : "0",
      description: "For experimental projects and solo developers.",
      features: ["3 Projects", "Community Support", "Basic AI Drafting", "Global Edge (Limited)"],
      cta: "Start for Free",
      highlight: false,
      icon: <Terminal className="text-slate-400" size={20} />
    },
    {
      name: "Professional",
      price: isAnnual ? "49" : "59",
      description: "For scaling teams and production-ready apps.",
      features: ["Unlimited Projects", "Priority Support", "Advanced AI (Context-Aware)", "Full API Access", "Custom Domains"],
      cta: "Get Started",
      highlight: true,
      icon: <Zap className="text-blue-600" size={20} />
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "Dedicated infrastructure for massive scale.",
      features: ["SLA Guarantees", "White-glove Onboarding", "Custom AI Models", "Audit Logs", "Dedicated Support"],
      cta: "Contact Sales",
      highlight: false,
      icon: <Shield className="text-slate-400" size={20} />
    }
  ];

  return (
    <section className="bg-blue-50 py-20 pb-25 px-4 sm:px-6 lg:px-8 relative overflow-hidden" id="pricing">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none opacity-[0.03]">
        <div className="absolute inset-0" style={{ backgroundImage: `radial-gradient(#000 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-sm font-black uppercase tracking-[0.3em] text-blue-600 mb-4">Transparent Pricing</h2>
          <h3 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tighter mb-6">
            Scales with your <span className="text-slate-400 italic">ambition.</span>
          </h3>
          
          {/* Annual Toggle */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <span className={`text-sm font-bold ${!isAnnual ? 'text-slate-900' : 'text-slate-400'}`}>Monthly</span>
            <button 
              onClick={() => setIsAnnual(!isAnnual)}
              className="w-14 h-7 bg-slate-100 rounded-full relative p-1 transition-all"
            >
              <div className={`w-5 h-5 bg-blue-600 rounded-full transition-all transform ${isAnnual ? 'translate-x-7' : 'translate-x-0'}`} />
            </button>
            <span className={`text-sm font-bold ${isAnnual ? 'text-slate-900' : 'text-slate-400'}`}>
              Yearly <span className="ml-1 text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full">-20%</span>
            </span>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, i) => (
            <div 
              key={i}
              className={`relative flex flex-col p-8 rounded-[2.5rem] transition-all duration-300 ${
                plan.highlight 
                ? 'bg-white border-2 border-blue-600 shadow-[0_40px_80px_-15px_rgba(59,130,246,0.15)] scale-105 z-20' 
                : 'bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-xl'
              }`}
            >
              <div className="flex items-center justify-between mb-8">
                <div className={`p-3 rounded-2xl ${plan.highlight ? 'bg-blue-50' : 'bg-white shadow-sm'}`}>
                  {plan.icon}
                </div>
                {plan.highlight && (
                  <span className="text-[10px] font-black uppercase tracking-widest bg-blue-600 text-white px-3 py-1 rounded-full">
                    Most Popular
                  </span>
                )}
              </div>

              <h4 className="text-2xl font-black text-slate-900 mb-2">{plan.name}</h4>
              <p className="text-slate-500 text-sm font-medium mb-6 leading-relaxed">
                {plan.description}
              </p>

              <div className="mb-8">
                <span className="text-5xl font-black text-slate-900">
                  {plan.price !== "Custom" && "$"}
                  {plan.price}
                </span>
                {plan.price !== "Custom" && <span className="text-slate-400 font-bold">/mo</span>}
              </div>

              <div className="space-y-4 mb-10 flex-1">
                {plan.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3 text-sm font-semibold text-slate-600">
                    <div className={`shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${plan.highlight ? 'bg-blue-100 text-blue-600' : 'bg-slate-200 text-slate-500'}`}>
                      <Check size={12} strokeWidth={3} />
                    </div>
                    {feature}
                  </div>
                ))}
              </div>

              <button className={`w-full py-4 rounded-2xl font-black text-sm transition-all flex items-center justify-center gap-2 group ${
                plan.highlight 
                ? 'bg-blue-600 text-white hover:bg-slate-900 shadow-lg shadow-blue-200' 
                : 'bg-white border border-slate-200 text-slate-900 hover:bg-slate-900 hover:text-white'
              }`}>
                {plan.cta} <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>

        {/* Bottom Feature Bar */}
        {/* <div className="mt-20 p-8 rounded-[3rem] bg-slate-900 text-white flex flex-col md:flex-row items-center justify-between gap-8">
           <div className="flex items-center gap-6">
              <div className="flex -space-x-4">
                 {[1,2,3].map(i => <div key={i} className="w-12 h-12 rounded-full border-4 border-slate-900 bg-slate-700" />)}
              </div>
              <div>
                 <p className="font-bold text-lg">Need a custom plan for a large org?</p>
                 <p className="text-slate-400 text-sm font-medium">Chat with our infrastructure architects today.</p>
              </div>
           </div>
           <button className="px-8 py-4 bg-white text-slate-900 rounded-2xl font-black text-sm flex items-center gap-2 hover:bg-blue-400 transition-colors">
              <MessageSquare size={18} /> Book a Demo
           </button>
        </div> */}
      </div>
    </section>
  );
};

export default Pricing;