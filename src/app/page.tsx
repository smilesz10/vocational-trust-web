'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import LoanEstimator from '@/components/LoanEstimator';
import ProcessTimeline from '@/components/ProcessTimeline';
import ApplicationForm from '@/components/ApplicationForm';
import FAQSection from '@/components/FAQSection';
import Footer from '@/components/Footer';

export default function Home() {
  const [selectedPrincipal, setSelectedPrincipal] = useState<number>(200000);
  const [selectedDuration, setSelectedDuration] = useState<number>(2);

  const handleSelectLoan = (amount: number, duration: number) => {
    setSelectedPrincipal(amount);
    setSelectedDuration(duration);
  };

  return (
    <main className="min-h-screen flex flex-col bg-surface-bg text-charcoal">
      <Header />
      <Hero />
      <LoanEstimator onSelectLoan={handleSelectLoan} />
      <ProcessTimeline />
      <ApplicationForm
        selectedPrincipal={selectedPrincipal}
        selectedDuration={selectedDuration}
      />
      <FAQSection />
      <Footer />
    </main>
  );
}
