'use client';

import { CheckCircle2, Zap, Smartphone, Wrench, BookOpen, Award, ArrowDown, Users, Sparkles, ShieldCheck } from 'lucide-react';

export default function Hero() {
  const scrollToForm = () => {
    const el = document.getElementById('application-form');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToEstimator = () => {
    const el = document.getElementById('estimator');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-24 bg-surface-bg border-b border-surface-border">
      {/* Subtle Background Glow Elements */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-mint/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-navy-900/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Column: Headline, Value Prop, Eligibility Checklist */}
          <div className="lg:col-span-7 space-y-6">

            {/* Top Pill Badge */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-navy-950/5 border border-navy-950/10 text-navy-950 text-xs font-bold tracking-wide">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-bright opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-brand"></span>
              </span>
              <span>Empowering Ugandan Vocational Students</span>
            </div>

            {/* Main Catchy Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-navy-950 tracking-tight leading-[1.15] sm:leading-[1.1]">
              Ease Your Life at School <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-brand to-emerald-mint">With Sente Loans</span>
            </h1>

            {/* Concise Value Proposition */}
            <p className="text-sm sm:text-lg text-charcoal-muted leading-relaxed max-w-2xl font-medium">
              Get fast emergency support from <strong className="text-navy-950 font-semibold">5,000 to 1,000,000 UGX</strong> for tuition fees, workshop tools, and living upkeep. Submit your application online, then meet with our loan officer to finalize and receive your loan.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 pt-2">
              <button
                onClick={scrollToForm}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-navy-950 hover:bg-navy-900 text-white font-bold text-sm sm:text-base shadow-navy flex items-center justify-center space-x-2 transition-all hover:scale-[1.02] active:scale-95 cursor-pointer"
              >
                <span>Apply For Loan</span>
                <ArrowDown className="w-5 h-5 text-emerald-bright animate-bounce" />
              </button>

              <button
                onClick={scrollToEstimator}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white hover:bg-surface-subtle text-navy-950 font-bold text-sm sm:text-base border border-surface-border shadow-sm flex items-center justify-center space-x-2 transition-all cursor-pointer"
              >
                <Zap className="w-5 h-5 text-emerald-brand" />
                <span>Calculate Repayment</span>
              </button>
            </div>

            {/* Eligibility Requirements Card (Checklist) */}
            <div id="eligibility" className="mt-8 bg-white p-4 sm:p-6 rounded-2xl border border-surface-border shadow-card relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-light rounded-bl-full opacity-50 pointer-events-none" />

              <div className="flex items-center space-x-2 mb-4">
                <ShieldCheck className="w-5 h-5 text-emerald-brand shrink-0" />
                <h3 className="text-xs sm:text-base font-bold text-navy-950 uppercase tracking-wider">
                  Eligibility Checklist (3 Quick Criteria)
                </h3>
              </div>

              <div className="space-y-3.5">
                <div className="flex items-start space-x-3 group">
                  <CheckCircle2 className="w-5 h-5 text-emerald-brand shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-navy-950">1. Currently Enrolled Vocational Student</h4>
                    <p className="text-[11px] sm:text-xs text-charcoal-muted">Active enrollment at a recognized Ugandan vocational institute, polytechnic, or technical academy.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 group">
                  <CheckCircle2 className="w-5 h-5 text-emerald-brand shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-navy-950">2. Valid Student ID & Admission Document</h4>
                    <p className="text-[11px] sm:text-xs text-charcoal-muted">Legitimate student registration number (e.g. VT/2026/012) and official institute identification.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 group">
                  <CheckCircle2 className="w-5 h-5 text-emerald-brand shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-navy-950">3. Registered Guarantor</h4>
                    <p className="text-[11px] sm:text-xs text-charcoal-muted">A parent, guardian, instructor, or employer contact to co-sign your application.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Visual Hero Banner / Interactive Showcase Card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">

              {/* Outer Card with Navy Gradient Header */}
              <div className="bg-white rounded-3xl border border-surface-border shadow-card-hover overflow-hidden transition-all">

                {/* Header Banner */}
                <div className="navy-gradient p-4 sm:p-6 text-white relative overflow-hidden">
                  <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-emerald-brand/20 rounded-full blur-xl pointer-events-none" />

                  <div className="flex items-center justify-between mb-4 gap-2">
                    <span className="px-2.5 py-1 bg-emerald-brand text-white text-[10px] sm:text-xs font-bold rounded-full uppercase tracking-wider flex items-center space-x-1 shrink-0">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Instant Support</span>
                    </span>
                    <span className="text-[10px] sm:text-xs text-slate-300 font-mono truncate">Ugandan Shillings (UGX)</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white mb-1">
                    Vocational Career Funding
                  </h3>
                  <p className="text-xs text-slate-200">
                    Designed specifically for practical trades and technical professions.
                  </p>
                </div>

                {/* Body Content & Features */}
                <div className="p-4 sm:p-6 space-y-4 bg-white">

                  {/* Category Feature Cards */}
                  <div className="grid grid-cols-3 gap-2 sm:gap-3">
                    <div className="p-2.5 sm:p-3 rounded-xl bg-surface-bg border border-surface-border text-center hover:border-emerald-brand transition-colors">
                      <div className="w-7 h-7 sm:w-8 sm:h-8 mx-auto mb-1 rounded-lg bg-navy-950 text-emerald-bright flex items-center justify-center">
                        <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </div>
                      <span className="text-[10px] sm:text-[11px] font-bold text-navy-950 block">Tuition & Fees</span>
                    </div>

                    <div className="p-2.5 sm:p-3 rounded-xl bg-surface-bg border border-surface-border text-center hover:border-emerald-brand transition-colors">
                      <div className="w-7 h-7 sm:w-8 sm:h-8 mx-auto mb-1 rounded-lg bg-navy-950 text-emerald-bright flex items-center justify-center">
                        <Wrench className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </div>
                      <span className="text-[10px] sm:text-[11px] font-bold text-navy-950 block">Tools & Gear</span>
                    </div>

                    <div className="p-2.5 sm:p-3 rounded-xl bg-surface-bg border border-surface-border text-center hover:border-emerald-brand transition-colors">
                      <div className="w-7 h-7 sm:w-8 sm:h-8 mx-auto mb-1 rounded-lg bg-navy-950 text-emerald-bright flex items-center justify-center">
                        <Smartphone className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </div>
                      <span className="text-[10px] sm:text-[11px] font-bold text-navy-950 block">Upkeep & Rent</span>
                    </div>
                  </div>

                  {/* Trust Stats Box */}
                  <div className="p-3.5 sm:p-4 rounded-2xl bg-emerald-light border border-emerald-border space-y-2 text-xs">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between font-bold text-navy-950 gap-0.5">
                      <span className="flex items-center space-x-1">
                        <Users className="w-4 h-4 text-emerald-brand shrink-0" />
                        <span>Loan Approval</span>
                      </span>
                      <span className="text-emerald-brand font-mono font-bold text-[11px] sm:text-xs">Online Form + Meeting</span>
                    </div>
                    <div className="flex justify-between items-center font-bold text-navy-950">
                      <span>Interest Rate</span>
                      <span className="text-emerald-brand font-bold">10% Weekly Interest</span>
                    </div>
                    <div className="flex justify-between items-center font-bold text-navy-950">
                      <span>Disbursement</span>
                      <span className="text-navy-950 font-bold">Given After Meeting</span>
                    </div>
                  </div>

                  {/* Testimonial Quote */}
                  <div className="p-3 rounded-xl bg-surface-bg border border-surface-border text-xs text-charcoal-muted italic flex items-center space-x-3">
                    <Award className="w-8 h-8 text-emerald-brand shrink-0" />
                    <p>
                      &quot;Vocational Trust helped me purchase my welding tool kit before final exams without missing class!&quot;
                    </p>
                  </div>

                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
