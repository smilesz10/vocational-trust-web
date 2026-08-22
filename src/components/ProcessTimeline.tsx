'use client';

import { FileText, UserCheck, Smartphone, Check, ArrowRight } from 'lucide-react';

export default function ProcessTimeline() {
  const steps = [
    {
      number: '01',
      title: 'Apply Online',
      description: 'Fill our 2-minute online application form with your student ID, course details, and registered guarantor.',
      icon: FileText,
      badge: 'Step 1',
    },
    {
      number: '02',
      title: 'Fast Verification',
      description: 'Our team verifies your institute enrollment status and confirms guarantor details automatically.',
      icon: UserCheck,
      badge: 'Step 2',
    },
    {
      number: '03',
      title: 'Mobile Cash Disbursement',
      description: 'Once approved, cash is transferred directly to your MTN Mobile Money or Airtel Money account.',
      icon: Smartphone,
      badge: 'Step 3',
    },
  ];

  return (
    <section id="how-it-works" className="py-16 bg-surface-bg border-b border-surface-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-navy-950/5 border border-navy-950/10 text-navy-950 text-xs font-bold uppercase tracking-wider mb-3">
            <span>Simple 3-Step Process</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-950 tracking-tight">
            How Vocational Trust Works
          </h2>
          <p className="mt-3 text-base text-charcoal-muted font-medium">
            From online request to mobile wallet cash in hand — hassle-free and built around your study schedule.
          </p>
        </div>

        {/* 3-Step Cards Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="bg-white rounded-3xl p-8 border border-surface-border shadow-card relative flex flex-col justify-between hover:shadow-card-hover hover:border-emerald-brand/40 transition-all group"
              >
                <div>
                  {/* Step Header Badge & Number */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-navy-950 text-white flex items-center justify-center group-hover:scale-110 group-hover:bg-emerald-brand transition-all shadow-navy">
                      <Icon className="w-7 h-7 text-emerald-bright group-hover:text-white" />
                    </div>
                    <span className="text-4xl font-black font-mono text-surface-border group-hover:text-emerald-brand/30 transition-colors">
                      {step.number}
                    </span>
                  </div>

                  {/* Step Title & Description */}
                  <div className="inline-block px-2.5 py-1 rounded-md bg-surface-subtle text-navy-950 text-xs font-bold mb-3">
                    {step.badge}
                  </div>
                  <h3 className="text-xl font-bold text-navy-950 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-sm text-charcoal-muted leading-relaxed font-medium">
                    {step.description}
                  </p>
                </div>

                {/* Mobile Money Supported Networks Badge (Step 3 specific) */}
                {idx === 2 && (
                  <div className="mt-6 pt-4 border-t border-surface-border flex items-center justify-between">
                    <span className="text-xs font-bold text-navy-950">Supported Providers:</span>
                    <div className="flex items-center space-x-2">
                      <span className="px-2 py-0.5 rounded bg-amber-500 text-white text-[10px] font-black tracking-wide">
                        MTN MoMo
                      </span>
                      <span className="px-2 py-0.5 rounded bg-red-600 text-white text-[10px] font-black tracking-wide">
                        Airtel Money
                      </span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}

        </div>

        {/* Network & Trust Banner */}
        <div className="mt-12 bg-white rounded-2xl p-6 border border-surface-border shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-emerald-light flex items-center justify-center text-emerald-brand shrink-0">
              <Check className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-navy-950">No Paperwork or Physical Bank Visits</h4>
              <p className="text-xs text-charcoal-muted">100% digital submission via smartphone or computer.</p>
            </div>
          </div>

          <button
            onClick={() => {
              const el = document.getElementById('application-form');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-6 py-2.5 rounded-xl bg-navy-950 hover:bg-navy-900 text-white text-xs font-bold flex items-center space-x-2 shadow-navy transition-all shrink-0 cursor-pointer"
          >
            <span>Start Now</span>
            <ArrowRight className="w-4 h-4 text-emerald-bright" />
          </button>
        </div>

      </div>
    </section>
  );
}
