'use client';

import { useState } from 'react';
import { Calculator, ArrowRight, Info, CheckCircle, RefreshCw } from 'lucide-react';

interface LoanEstimatorProps {
  onSelectLoan?: (amount: number, duration: number) => void;
}

export default function LoanEstimator({ onSelectLoan }: LoanEstimatorProps) {
  // Default principal: 50,000 UGX
  const [principal, setPrincipal] = useState<number>(50000);
  // Default duration: 2 Months
  const [durationMonths, setDurationMonths] = useState<number>(2);

  const MIN_AMOUNT = 5000;
  const MAX_AMOUNT = 1000000;
  const STEP = 5000;

  // Calculation Logic: 10% interest accumulated monthly
  const MONTHLY_INTEREST_RATE = 0.10;
  const totalInterest = Math.round(principal * MONTHLY_INTEREST_RATE * durationMonths);
  const totalRepayment = principal + totalInterest;

  // Repayment Breakdown
  const monthlyRepayment = Math.round(totalRepayment / durationMonths);
  const totalWeeks = durationMonths * 4; // Approx 4 weeks per month
  const weeklyRepayment = Math.round(totalRepayment / totalWeeks);

  const formatUGX = (val: number) => {
    return val.toLocaleString('en-UG') + ' UGX';
  };

  const handleApplyClick = () => {
    if (onSelectLoan) {
      onSelectLoan(principal, durationMonths);
    }
    const formElement = document.getElementById('application-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="estimator" className="py-16 bg-white border-b border-surface-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-light border border-emerald-border text-emerald-brand text-xs font-bold uppercase tracking-wider mb-3">
            <Calculator className="w-4 h-4" />
            <span>Interactive Calculator</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-950 tracking-tight">
            Transparent Micro-Loan Estimator
          </h2>
          <p className="mt-3 text-base text-charcoal-muted font-medium">
            Calculate exact total repayment starting from 5,000 UGX with 10% monthly accumulated interest.
          </p>
        </div>

        {/* Calculator Main Box */}
        <div className="max-w-4xl mx-auto bg-surface-bg rounded-3xl border border-surface-border p-6 sm:p-10 shadow-card">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Interactive Inputs (Slider & Duration Selector) */}
            <div className="lg:col-span-7 space-y-8">
              
              {/* 1. Principal Slider */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label htmlFor="principal-slider" className="text-sm font-bold text-navy-950 flex items-center space-x-1.5">
                    <span>Requested Loan Amount</span>
                    <span className="text-xs font-normal text-charcoal-muted">(Principal)</span>
                  </label>
                  <span className="text-2xl font-black text-emerald-brand font-mono">
                    {formatUGX(principal)}
                  </span>
                </div>

                <div className="relative pt-2">
                  <input
                    id="principal-slider"
                    type="range"
                    min={MIN_AMOUNT}
                    max={MAX_AMOUNT}
                    step={STEP}
                    value={principal}
                    onChange={(e) => setPrincipal(Number(e.target.value))}
                    className="w-full h-3 bg-surface-border rounded-lg appearance-none cursor-pointer accent-emerald-brand"
                    aria-label="Loan Amount Slider"
                  />
                  
                  {/* Ticks & Range Labels */}
                  <div className="flex justify-between text-xs font-semibold text-charcoal-muted mt-2">
                    <span>5,000 UGX</span>
                    <span>500,000 UGX</span>
                    <span>1,000,000 UGX</span>
                  </div>
                </div>

                {/* Preset Quick Select Buttons */}
                <div className="flex flex-wrap gap-2 pt-1">
                  <span className="text-xs font-bold text-navy-950 self-center mr-1">Quick Select:</span>
                  {[5000, 50000, 200000, 500000, 1000000].map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setPrincipal(amt)}
                      className={`px-3 py-1 text-xs font-semibold rounded-lg border transition-all ${
                        principal === amt
                          ? 'bg-navy-950 text-emerald-bright border-navy-950 shadow-sm'
                          : 'bg-white text-navy-950 border-surface-border hover:bg-surface-subtle'
                      }`}
                    >
                      {amt.toLocaleString('en-UG')} UGX
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Duration Selector */}
              <div className="space-y-3">
                <label className="block text-sm font-bold text-navy-950">
                  Repayment Duration
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[1, 2, 3].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setDurationMonths(m)}
                      className={`py-3 px-4 rounded-xl font-bold text-sm border flex flex-col items-center justify-center transition-all cursor-pointer ${
                        durationMonths === m
                          ? 'bg-navy-950 text-white border-navy-950 shadow-navy ring-2 ring-emerald-brand'
                          : 'bg-white text-navy-950 border-surface-border hover:border-emerald-brand hover:bg-emerald-light/20'
                      }`}
                    >
                      <span className="text-base">{m} {m === 1 ? 'Month' : 'Months'}</span>
                      <span className={`text-[11px] mt-0.5 ${durationMonths === m ? 'text-emerald-bright' : 'text-charcoal-muted'}`}>
                        {m * 4} Weeks
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Note about 10% monthly interest */}
              <div className="flex items-start space-x-2 p-3 rounded-xl bg-white border border-surface-border text-xs text-charcoal-muted">
                <Info className="w-4 h-4 text-emerald-brand shrink-0 mt-0.5" />
                <p>
                  Vocational Trust applies a transparent <strong className="text-navy-950 font-semibold">10% interest accumulated monthly</strong> on the principal loan amount.
                </p>
              </div>

            </div>

            {/* Right Column: Calculation Breakdown Card */}
            <div className="lg:col-span-5">
              <div className="navy-gradient text-white rounded-2xl p-6 sm:p-8 space-y-6 shadow-navy relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-mint/10 rounded-full blur-2xl pointer-events-none" />

                <div className="border-b border-white/10 pb-4">
                  <span className="text-xs font-semibold text-emerald-bright uppercase tracking-wider block mb-1">
                    Repayment Summary
                  </span>
                  <div className="text-3xl font-black text-white font-mono tracking-tight">
                    {formatUGX(totalRepayment)}
                  </div>
                  <p className="text-xs text-slate-300 mt-1">
                    Total amount due after {durationMonths} month({durationMonths * 4} weeks)
                  </p>
                </div>

                {/* Calculation Details List */}
                <div className="space-y-3 text-xs">
                  <div className="flex justify-between items-center text-slate-200">
                    <span>Principal Amount</span>
                    <span className="font-mono font-bold text-white">{formatUGX(principal)}</span>
                  </div>

                  <div className="flex justify-between items-center text-slate-200">
                    <span>Monthly Interest (10%/mo × {durationMonths} mo)</span>
                    <span className="font-mono font-bold text-emerald-bright">+ {formatUGX(totalInterest)}</span>
                  </div>

                  <div className="border-t border-white/10 my-2 pt-2" />

                  <div className="flex justify-between items-center text-slate-200">
                    <span>Monthly Repayment</span>
                    <span className="font-mono font-bold text-white">{formatUGX(monthlyRepayment)} / mo</span>
                  </div>

                  <div className="flex justify-between items-center text-slate-200">
                    <span>Weekly Installment</span>
                    <span className="font-mono font-bold text-emerald-bright">{formatUGX(weeklyRepayment)} / wk</span>
                  </div>
                </div>

                {/* Apply Button */}
                <button
                  onClick={handleApplyClick}
                  className="w-full py-3.5 rounded-xl bg-emerald-brand hover:bg-emerald-600 text-white font-extrabold text-sm shadow-md flex items-center justify-center space-x-2 transition-all hover:shadow-lg active:scale-95 cursor-pointer"
                  id="estimator-apply-btn"
                >
                  <span>Apply For {formatUGX(principal)}</span>
                  <ArrowRight className="w-4 h-4 text-emerald-bright" />
                </button>

                <div className="flex items-center justify-center space-x-1.5 text-[11px] text-slate-300">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-bright" />
                  <span>Auto-fills online form to schedule your meeting</span>
                </div>

              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
