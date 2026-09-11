'use client';

import { GraduationCap, ShieldCheck, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="navy-gradient text-white border-t border-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-6 sm:gap-8 md:gap-10">
          
          {/* Col 1: Brand & Mission */}
          <div className="sm:col-span-2 md:col-span-5 space-y-3 sm:space-y-4">
            <div 
              className="flex items-center space-x-3 cursor-pointer" 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-emerald-brand flex items-center justify-center text-white shadow-md">
                <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <div className="flex items-center space-x-1.5">
                <span className="font-extrabold text-lg sm:text-xl tracking-tight text-white">VOCATIONAL</span>
                <span className="font-extrabold text-lg sm:text-xl tracking-tight text-emerald-bright">TRUST</span>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-normal sm:leading-relaxed max-w-sm">
              Vocational Trust is an institutional micro-financing service empowering vocational students in Uganda with accessible short-term financial solutions for tuition, workshop tools, and living upkeep.
            </p>

            <div className="flex items-center space-x-2 pt-1 sm:pt-2 text-xs text-emerald-bright font-semibold">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Online Pre-Application & In-Person Loaner Consultation</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="sm:col-span-1 md:col-span-3 space-y-2.5 sm:space-y-3">
            <h4 className="text-xs font-bold text-emerald-bright uppercase tracking-wider">
              Quick Navigation
            </h4>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-x-4 gap-y-2 text-xs font-medium text-slate-300">
              <li>
                <button onClick={() => scrollTo('eligibility')} className="hover:text-white transition-colors cursor-pointer text-left">
                  Eligibility Criteria
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('estimator')} className="hover:text-white transition-colors cursor-pointer text-left">
                  UGX Calculator
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('how-it-works')} className="hover:text-white transition-colors cursor-pointer text-left">
                  3-Step Process
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('application-form')} className="hover:text-white transition-colors cursor-pointer text-left">
                  Apply Online Form
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('faq')} className="hover:text-white transition-colors cursor-pointer text-left">
                  FAQs
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Support Contact & Location */}
          <div className="sm:col-span-1 md:col-span-4 space-y-2.5 sm:space-y-3">
            <h4 className="text-xs font-bold text-emerald-bright uppercase tracking-wider">
              Student Support Center
            </h4>
            <div className="space-y-2 text-xs text-slate-300">
              <div className="flex items-center space-x-2.5">
                <MapPin className="w-4 h-4 text-emerald-bright shrink-0" />
                <span>Institute Services Wing, Kampala, Uganda</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-emerald-bright shrink-0" />
                <span className="font-mono text-[11px] sm:text-xs">+256 (0) 770 000 000 / +256 (0) 700 000 000</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-emerald-bright shrink-0" />
                <span className="font-mono text-[11px] sm:text-xs">support@vocationaltrust.ug</span>
              </div>
            </div>

            <div className="pt-1 sm:pt-2 flex flex-wrap gap-1.5 sm:gap-2">
              <span className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded bg-white/10 text-white text-[10px] font-bold">
                MTN MoMo
              </span>
              <span className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded bg-white/10 text-white text-[10px] font-bold">
                Airtel Money
              </span>
              <span className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded bg-white/10 text-emerald-bright text-[10px] font-bold">
                Google Sheets Backend
              </span>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-6 pt-5 md:mt-12 md:pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400 gap-3 sm:gap-4 text-center sm:text-left">
          <p>&copy; {new Date().getFullYear()} Vocational Trust Institute Service. All rights reserved.</p>
          <div className="flex flex-wrap justify-center items-center gap-x-3 gap-y-1">
            <span className="hover:text-slate-200 cursor-pointer">Privacy Policy</span>
            <span className="hidden sm:inline">&bull;</span>
            <span className="hover:text-slate-200 cursor-pointer">Terms of Service</span>
            <span className="hidden sm:inline">&bull;</span>
            <span className="hover:text-slate-200 cursor-pointer">Student Charter</span>
          </div>
        </div>

      </div>
    </footer>
  );
}

