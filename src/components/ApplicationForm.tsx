'use client';
import { useState } from 'react';

interface ApplicationFormProps {
  selectedPrincipal: number;
  selectedDuration: number;
}

export default function ApplicationForm({ selectedPrincipal, selectedDuration }: ApplicationFormProps) {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    const form = e.currentTarget;
    const formData = new FormData(form);

    // Dynamic interest calculation (10% accumulated monthly)
    const totalInterest = Math.round(selectedPrincipal * 0.10 * selectedDuration);
    const totalPayable = selectedPrincipal + totalInterest;

    const payload = {
      fullName: formData.get('fullName'),
      studentId: formData.get('studentId'),
      courseName: formData.get('courseName'),
      phone: formData.get('phone'),
      guarantor: formData.get('guarantor'),
      loanPurpose: formData.get('loanPurpose'),
      requestedAmount: `UGX ${selectedPrincipal.toLocaleString()}`,
      duration: `${selectedDuration} Month(s)`,
      totalPayable: `UGX ${totalPayable.toLocaleString()}`
    };

    try {
      const endpoint = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL;

      if (!endpoint) {
        throw new Error("Missing NEXT_PUBLIC_GOOGLE_SCRIPT_URL in .env.local");
      }

      await fetch(endpoint, {
        method: 'POST',
        mode: 'no-cors', // Bypasses CORS limitations for Google Apps Script redirects
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      setLoading(false);
      setSubmitted(true);
      form.reset();
    } catch (error: any) {
      console.error('Submission failed:', error);
      setErrorMsg('Something went wrong. Please try again or contact support.');
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <section className="py-12 px-4 max-w-2xl mx-auto">
        <div className="bg-emerald-50 border border-emerald-200 p-8 rounded-2xl text-center shadow-sm">
          <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-xl">
            ✓
          </div>
          <h3 className="text-2xl font-bold text-emerald-900">Application Submitted!</h3>
          <p className="text-emerald-700 mt-2">
            We have received your application for <strong>UGX {selectedPrincipal.toLocaleString()}</strong> over {selectedDuration} month(s).
            Our loan officer will contact your phone number shortly to schedule a brief meeting to verify your details and issue your loan.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="mt-6 text-sm text-emerald-800 underline font-semibold hover:text-emerald-950"
          >
            Submit another application
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 px-4 max-w-3xl mx-auto" id="apply">
      <div className="bg-white p-6 md:p-8 rounded-2xl shadow-md border border-gray-100">
        <h2 className="text-2xl font-bold text-[#001B3D] mb-2">Complete Loan Application</h2>
        <p className="text-sm text-gray-600 mb-6">
          Selected Loan: <span className="font-semibold text-emerald-600">UGX {selectedPrincipal.toLocaleString()}</span> for {selectedDuration} Month(s) &bull; <span className="text-emerald-700 font-medium">Apply online to schedule your meeting with the loaner</span>
        </p>

        {errorMsg && (
          <div className="mb-4 p-3 bg-red-50 text-red-700 text-sm rounded-lg border border-red-200">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Full Name</label>
            <input
              name="fullName"
              type="text"
              placeholder="e.g. John Doe"
              required
              className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-[#001B3D] outline-none text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Student ID / Registration No.</label>
            <input
              name="studentId"
              type="text"
              placeholder="e.g. VT/2026/012"
              required
              className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-[#001B3D] outline-none text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Course / Department</label>
            <input
              name="courseName"
              type="text"
              placeholder="e.g. Automotive Engineering"
              required
              className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-[#001B3D] outline-none text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Mobile Money Phone Number</label>
            <input
              name="phone"
              type="tel"
              placeholder="0770000000"
              required
              className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-[#001B3D] outline-none text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Guarantor Name & Phone</label>
            <input
              name="guarantor"
              type="text"
              placeholder="e.g. Jane Doe (0780000000)"
              required
              className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-[#001B3D] outline-none text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Loan Purpose</label>
            <select
              name="loanPurpose"
              required
              className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-[#001B3D] outline-none text-sm bg-white"
            >
              <option value="">Select Purpose</option>
              <option value="Tuition Fees">Tuition / Exam Fees</option>
              <option value="Tools & Equipment">Workshop Tools & Equipment</option>
              <option value="Living Expenses">Living Expenses / Upkeep</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="md:col-span-2 mt-2 bg-[#001B3D] text-white py-3 px-6 rounded-lg font-bold hover:bg-[#00285c] transition-all disabled:opacity-50"
          >
            {loading ? 'Submitting Application...' : 'Submit Loan Application'}
          </button>
        </form>
      </div>
    </section>
  );
}