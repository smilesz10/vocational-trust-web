'use client';

import { useState } from 'react';
import { HelpCircle, ChevronDown } from 'lucide-react';

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How fast will I receive my loan after submitting the form?',
      a: 'Once your application form is submitted, our team verifies your institute enrollment and guarantor details. Approved funds are disbursed to your MTN Mobile Money or Airtel Money wallet within 24 hours (often in under 4 hours during institute hours).',
    },
    {
      q: 'How is the flat 5% administrative fee calculated?',
      a: 'Vocational Trust charges a simple flat 5% fee on the principal loan amount. For example, if you borrow 200,000 UGX, the administrative fee is 10,000 UGX, bringing your total repayment to 210,000 UGX. There are no compounding interest rates or hidden charges.',
    },
    {
      q: 'How do I repay my micro-loan?',
      a: 'Repayments can be made in weekly installments or a lump sum via MTN Mobile Money (*165#) or Airtel Money (*185#) using your Application Reference ID. Reminders are sent via SMS prior to each due date.',
    },
    {
      q: 'What if I need an extension on my loan duration?',
      a: 'If you face unexpected difficulties, contact your student counselor or our support team via WhatsApp prior to your due date. We offer flexible 1-week extensions for verified vocational students in good standing.',
    },
    {
      q: 'How is my application data saved?',
      a: 'Your application is transmitted securely to our Next.js backend and automatically recorded into our Google Sheets Student Registry for instant review by our verification officers.',
    },
  ];

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-16 bg-surface-bg border-b border-surface-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-navy-950/5 border border-navy-950/10 text-navy-950 text-xs font-bold uppercase tracking-wider mb-3">
            <HelpCircle className="w-4 h-4 text-emerald-brand" />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-950 tracking-tight">
            Got Questions? We Have Answers.
          </h2>
          <p className="mt-2 text-sm text-charcoal-muted font-medium">
            Everything you need to know about Vocational Trust student micro-financing.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-surface-border overflow-hidden transition-all shadow-sm"
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full p-5 text-left flex items-center justify-between font-bold text-navy-950 text-base focus:outline-none hover:text-emerald-brand transition-colors cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-emerald-brand transition-transform duration-200 shrink-0 ml-2 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-sm text-charcoal-muted border-t border-surface-subtle leading-relaxed font-medium">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
