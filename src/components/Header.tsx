'use client';

import { useState } from 'react';
import { ShieldCheck, ArrowRight, Menu, X, GraduationCap } from 'lucide-react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-surface-border transition-all">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <div
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center space-x-2 sm:space-x-3 cursor-pointer group shrink min-w-0"
        >
          <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl navy-gradient flex items-center justify-center text-white shadow-navy group-hover:scale-105 transition-transform shrink-0">
            <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-bright" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center space-x-1 flex-wrap">
              <span className="font-extrabold text-sm sm:text-base md:text-xl tracking-tight text-navy-950">OSUOMEN</span>
              <span className="font-extrabold text-xs sm:text-base md:text-xl tracking-tight text-emerald-brand truncate">SENTE LOAN - KYEMA</span>
            </div>
            <p className="text-[9px] sm:text-[11px] font-semibold text-charcoal-muted uppercase tracking-wider -mt-0.5 truncate">
              Micro-Loans for Vocational Students
            </p>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8 text-sm font-semibold text-navy-900">
          <button
            onClick={() => scrollToSection('eligibility')}
            className="hover:text-emerald-brand transition-colors cursor-pointer"
          >
            Eligibility
          </button>
          <button
            onClick={() => scrollToSection('estimator')}
            className="hover:text-emerald-brand transition-colors cursor-pointer"
          >
            Loan Estimator
          </button>
          <button
            onClick={() => scrollToSection('how-it-works')}
            className="hover:text-emerald-brand transition-colors cursor-pointer"
          >
            How It Works
          </button>
          <button
            onClick={() => scrollToSection('faq')}
            className="hover:text-emerald-brand transition-colors cursor-pointer"
          >
            FAQ
          </button>
        </nav>

        {/* Desktop CTA Button */}
        <div className="hidden lg:flex items-center space-x-3 xl:space-x-4">
          <div className="flex items-center space-x-1.5 text-xs font-semibold px-3 py-1.5 bg-emerald-light text-emerald-brand rounded-full border border-emerald-border">
            <ShieldCheck className="w-4 h-4 text-emerald-brand" />
            <span>10% Weekly Interest</span>
          </div>
          <button
            onClick={() => scrollToSection('application-form')}
            className="px-5 py-2.5 xl:px-6 xl:py-3 rounded-xl bg-navy-950 hover:bg-navy-900 text-white font-bold text-sm shadow-navy flex items-center space-x-2 transition-all hover:shadow-lg active:scale-95 group cursor-pointer"
            id="header-apply-cta"
          >
            <span>Apply Now</span>
            <ArrowRight className="w-4 h-4 text-emerald-bright group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="lg:hidden flex items-center space-x-1.5 sm:space-x-2 shrink-0">
          <button
            onClick={() => scrollToSection('application-form')}
            className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg bg-navy-950 text-white font-bold text-xs flex items-center space-x-1 shadow-sm active:scale-95"
          >
            <span>Apply</span>
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 sm:p-2 rounded-lg text-navy-950 hover:bg-surface-subtle transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-surface-border px-4 pt-3 pb-6 space-y-3 shadow-lg animate-in slide-in-from-top duration-200">
          <button
            onClick={() => scrollToSection('eligibility')}
            className="block w-full text-left py-2 text-sm sm:text-base font-semibold text-navy-950 hover:text-emerald-brand border-b border-surface-subtle"
          >
            Eligibility Requirements
          </button>
          <button
            onClick={() => scrollToSection('estimator')}
            className="block w-full text-left py-2 text-sm sm:text-base font-semibold text-navy-950 hover:text-emerald-brand border-b border-surface-subtle"
          >
            Interactive Loan Estimator
          </button>
          <button
            onClick={() => scrollToSection('how-it-works')}
            className="block w-full text-left py-2 text-sm sm:text-base font-semibold text-navy-950 hover:text-emerald-brand border-b border-surface-subtle"
          >
            How It Works
          </button>
          <button
            onClick={() => scrollToSection('faq')}
            className="block w-full text-left py-2 text-sm sm:text-base font-semibold text-navy-950 hover:text-emerald-brand border-b border-surface-subtle"
          >
            Frequently Asked Questions
          </button>
          <div className="pt-2">
            <button
              onClick={() => scrollToSection('application-form')}
              className="w-full py-3 rounded-xl bg-navy-950 text-white font-bold text-center flex items-center justify-center space-x-2 shadow-navy"
            >
              <span>Start Loan Application</span>
              <ArrowRight className="w-4 h-4 text-emerald-bright" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
