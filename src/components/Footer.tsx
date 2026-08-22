'use client';

import { GraduationCap, ShieldCheck, Phone, Mail, MapPin, ExternalLink } from 'lucide-react';

export default function Footer() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="navy-gradient text-white border-t border-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Col 1: Brand & Mission */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <div className="w-10 h-10 rounded-xl bg-emerald-brand flex items-center justify-center text-white shadow-md">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div className="flex items-center space-x-1.5">
                <span className="font-extrabold text-xl tracking-tight text-white">VOCATIONAL</span>
                <span className="font-extrabold text-xl tracking-tight text-emerald-bright">TRUST</span>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed max-w-sm">
              Vocational Trust is an institutional micro-financing service empowering vocational students in Uganda with accessible short-term financial solutions for tuition, workshop tools, and living upkeep.
            </p>

            <div className="flex items-center space-x-2 pt-2 text-xs text-emerald-bright font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>Integrated with Google Sheets Registry & Mobile Money Payouts</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-emerald-bright uppercase tracking-wider">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs font-medium text-slate-300">
              <li>
                <button onClick={() => scrollTo('eligibility')} className="hover:text-white transition-colors cursor-pointer">
                  Eligibility Criteria
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('estimator')} className="hover:text-white transition-colors cursor-pointer">
                  UGX Loan Calculator
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('how-it-works')} className="hover:text-white transition-colors cursor-pointer">
                  3-Step Process
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('application-form')} className="hover:text-white transition-colors cursor-pointer">
                  Apply Online Form
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('faq')} className="hover:text-white transition-colors cursor-pointer">
                  Frequently Asked Questions
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Support Contact & Location */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-bold text-emerald-bright uppercase tracking-wider">
              Student Support Center
            </h4>
            <div className="space-y-2.5 text-xs text-slate-300">
              <div className="flex items-center space-x-2.5">
                <MapPin className="w-4 h-4 text-emerald-bright shrink-0" />
                <span>Institute Services Wing, Kampala, Uganda</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-emerald-bright shrink-0" />
                <span className="font-mono">+256 (0) 770 000 000 / +256 (0) 700 000 000</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-emerald-bright shrink-0" />
                <span className="font-mono">support@vocationaltrust.ug</span>
              </div>
            </div>

            <div className="pt-2 flex items-center space-x-2">
              <span className="px-2.5 py-1 rounded bg-white/10 text-white text-[10px] font-bold">
                MTN MoMo
              </span>
              <span className="px-2.5 py-1 rounded bg-white/10 text-white text-[10px] font-bold">
                Airtel Money
              </span>
              <span className="px-2.5 py-1 rounded bg-white/10 text-emerald-bright text-[10px] font-bold">
                Google Sheets Backend
              </span>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400 gap-4">
          <p>&copy; {new Date().getFullYear()} Vocational Trust Institute Service. All rights reserved.</p>
          <div className="flex items-center space-x-4">
            <span className="hover:text-slate-200 cursor-pointer">Privacy Policy</span>
            <span>&bull;</span>
            <span className="hover:text-slate-200 cursor-pointer">Terms of Service</span>
            <span>&bull;</span>
            <span className="hover:text-slate-200 cursor-pointer">Student Charter</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
