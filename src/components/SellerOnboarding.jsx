import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';

const SellerOnboarding = ({ onComplete }) => {
  const steps = [
    { label: 'Business Name', key: 'businessName', placeholder: 'e.g. CloudSync Inc.' },
    { label: 'Industry', key: 'industry', placeholder: 'e.g. SaaS, Healthcare, Retail' },
    { label: 'Annual Revenue', key: 'revenue', placeholder: 'e.g. $5M' },
    { label: 'Year Founded', key: 'founded', placeholder: 'e.g. 2015' },
    { label: 'Number of Employees', key: 'employees', placeholder: 'e.g. 25' },
    { label: 'Headquarters Location', key: 'location', placeholder: 'e.g. San Francisco, CA' },
    { label: 'Brief Business Description', key: 'description', placeholder: 'Short overview...' },
    { label: 'Unique Value Proposition', key: 'uniqueValue', placeholder: 'Why buyers should pick you' },
    { label: 'Reason for Selling', key: 'reason', placeholder: 'e.g. Strategic exit, retirement' },
    { label: 'Ideal Buyer Profile', key: 'idealBuyer', placeholder: 'e.g. Growth-focused acquirer' },
    { label: 'Preferred Deal Timeline', key: 'timeline', placeholder: 'e.g. 3-6 months' },
  ];

  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({});

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [steps[step].key]: e.target.value }));
  };

  const next = () => {
    if (step < steps.length - 1) setStep(step + 1);
    else onComplete(formData);
  };

  const prev = () => setStep(step - 1);

  return (
    <div className="max-w-lg mx-auto p-6 bg-white rounded shadow">
      <div className="mb-4 text-sm text-gray-500">Step {step + 1} of {steps.length}</div>
      <h2 className="text-lg font-semibold mb-2">{steps[step].label}</h2>
      <input
        type="text"
        value={formData[steps[step].key] || ''}
        onChange={handleChange}
        placeholder={steps[step].placeholder}
        className="w-full border p-2 rounded"
      />
      <div className="flex justify-between mt-6">
        <button
          disabled={step === 0}
          onClick={prev}
          className="flex items-center px-4 py-2 bg-gray-200 rounded disabled:bg-gray-100"
        >
          <ChevronLeft className="w-4 h-4 mr-1" /> Back
        </button>
        <button
          onClick={next}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded"
        >
          {step === steps.length - 1 ? 'Finish' : 'Next'} 
          {step === steps.length - 1 ? <Check className="w-4 h-4 ml-1" /> : <ChevronRight className="w-4 h-4 ml-1" />}
        </button>
      </div>
    </div>
  );
};

export default SellerOnboarding;
