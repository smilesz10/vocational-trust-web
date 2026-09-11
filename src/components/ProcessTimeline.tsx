'use client';

import { FileText, Users, Handshake, Check, ArrowRight } from 'lucide-react';

export default function ProcessTimeline() {
  const steps = [
    {
      number: '01',
      title: 'Apply Online',
      description: 'Fill out our quick 2-minute online application form with your student ID, course details, and requested loan amount.',
      icon: FileText,
      badge: 'Step 1',
    },
    {
      number: '02',
      title: 'Meet with the Loaner (0760304879 / 0786916848) ',
      description: 'Our loan officer schedules a brief meeting with you at your institute or agreed meeting location to verify details.',
      icon: Users,
      badge: 'Step 2',
    },
    {
      number: '03',
      title: 'Receive Your Loan',
      description: 'Once you meet with the loan officer and sign the agreement, your loan is approved and disbursed on the spot.',
      icon: Handshake,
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
            Apply online from anywhere, meet with our loan officer, and get your loan issued directly.
          </p>
        </div>

        {/* 3-Step Cards Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 relative">

          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="bg-white rounded-3xl p-5 sm:p-8 border border-surface-border shadow-card relative flex flex-col justify-between hover:shadow-card-hover hover:border-emerald-brand/40 transition-all group"
              >
                <div>
                  {/* Step Header Badge & Number */}
                  <div className="flex items-center justify-between mb-5 sm:mb-6">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-navy-950 text-white flex items-center justify-center group-hover:scale-110 group-hover:bg-emerald-brand transition-all shadow-navy">
                      <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-emerald-bright group-hover:text-white" />
                    </div>
                    <span className="text-3xl sm:text-4xl font-black font-mono text-surface-border group-hover:text-emerald-brand/30 transition-colors">
                      {step.number}
                    </span>
                  </div>

                  {/* Step Title & Description */}
                  <div className="inline-block px-2.5 py-1 rounded-md bg-surface-subtle text-navy-950 text-xs font-bold mb-3">
                    {step.badge}
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-navy-950 mb-2 leading-snug">
                    {idx === 1 ? (
                      <>
                        Meet with the Loaner
                        <span className="block text-xs font-semibold text-emerald-brand font-mono mt-1">
                          0760304879 / 0786916848
                        </span>
                      </>
                    ) : (
                      step.title
                    )}
                  </h3>
                  <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed font-medium">
                    {step.description}
                  </p>
                </div>

                {/* Status Badge (Step 3 specific) */}
                {idx === 2 && (
                  <div className="mt-5 sm:mt-6 pt-4 border-t border-surface-border flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-navy-950">Loan Release:</span>
                    <span className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded bg-emerald-light text-emerald-brand text-[11px] sm:text-xs font-bold tracking-wide">
                      Given After Meeting
                    </span>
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
              <h4 className="text-sm font-bold text-navy-950">Easy Online Application + In-Person Meeting</h4>
              <p className="text-xs text-charcoal-muted">Start online on your phone or computer, then meet your assigned loan officer.</p>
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
