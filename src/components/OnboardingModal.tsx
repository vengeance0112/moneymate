import { useState } from 'react';
import Card from './layout/Card';

interface OnboardingData {
  name: string;
  salary: number;
  rent: number;
  spendPercent: number;
  priorities: string[];
}

interface OnboardingModalProps {
  onComplete: (data: OnboardingData) => void;
}

const priorityOptions = [
  { id: 'save', label: 'Build Emergency Fund' },
  { id: 'invest', label: 'Invest for Future' },
  { id: 'debt', label: 'Reduce Debt' },
  { id: 'goals', label: 'Achieve Financial Goals' },
  { id: 'spend', label: 'Control Spending' }
];

export default function OnboardingModal({ onComplete }: OnboardingModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<OnboardingData>({
    name: '',
    salary: 65000,
    rent: 25000,
    spendPercent: 75,
    priorities: ['save', 'invest']
  });

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    }
  };

  const handleComplete = () => {
    onComplete(formData);
  };

  const handlePriorityToggle = (id: string) => {
    setFormData(prev => ({
      ...prev,
      priorities: prev.priorities.includes(id)
        ? prev.priorities.filter(p => p !== id)
        : [...prev.priorities, id]
    }));
  };

  const isStepValid = () => {
    if (step === 1) return formData.name.trim().length > 0;
    if (step === 2) return formData.salary > 0;
    if (step === 3) return formData.rent > 0;
    if (step === 4) return formData.priorities.length > 0;
    return true;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-[#003366]">Welcome to MoneyMate</h2>
          <div className="text-sm font-semibold text-gray-500">Step {step}/4</div>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-2 mb-8">
          <div
            className="bg-[#003366] h-2 rounded-full transition-all duration-300"
            style={{ width: `${(step / 4) * 100}%` }}
          />
        </div>

        <div className="space-y-4 mb-8 min-h-[250px]">
          {step === 1 && (
            <div className="animate-fadeIn">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">What's your name?</h3>
              <input
                type="text"
                placeholder="Enter your name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#003366]"
                autoFocus
              />
              <p className="text-sm text-gray-500 mt-3">We'll personalize your experience</p>
            </div>
          )}

          {step === 2 && (
            <div className="animate-fadeIn">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Monthly Income</h3>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-lg">₹</span>
                <input
                  type="number"
                  placeholder="Enter monthly salary"
                  value={formData.salary}
                  onChange={(e) => setFormData({ ...formData, salary: Number(e.target.value) })}
                  className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#003366]"
                  autoFocus
                />
              </div>
              <p className="text-sm text-gray-500 mt-3">This helps us calculate your safe-to-spend limit</p>
            </div>
          )}

          {step === 3 && (
            <div className="animate-fadeIn">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Monthly Rent / Housing</h3>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-lg">₹</span>
                <input
                  type="number"
                  placeholder="Enter monthly rent"
                  value={formData.rent}
                  onChange={(e) => setFormData({ ...formData, rent: Number(e.target.value) })}
                  className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#003366]"
                  autoFocus
                />
              </div>
              <p className="text-sm text-gray-500 mt-3">
                That's {Math.round((formData.rent / formData.salary) * 100)}% of your income
              </p>
            </div>
          )}

          {step === 4 && (
            <div className="animate-fadeIn">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">What matters most to you?</h3>
              <p className="text-sm text-gray-600 mb-4">Select all that apply</p>
              <div className="space-y-2">
                {priorityOptions.map(option => (
                  <label
                    key={option.id}
                    className="flex items-center gap-3 p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
                  >
                    <input
                      type="checkbox"
                      checked={formData.priorities.includes(option.id)}
                      onChange={() => handlePriorityToggle(option.id)}
                      className="w-5 h-5 rounded accent-[#003366]"
                    />
                    <span className="text-gray-700">{option.label}</span>
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex gap-3">
          {step > 1 && (
            <button
              onClick={() => setStep(step - 1)}
              className="flex-1 px-4 py-2.5 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
            >
              Back
            </button>
          )}

          <button
            onClick={step === 4 ? handleComplete : handleNext}
            disabled={!isStepValid()}
            className={`flex-1 px-4 py-2.5 rounded-lg font-medium transition-colors ${
              isStepValid()
                ? 'bg-[#003366] text-white hover:bg-[#004080]'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            {step === 4 ? 'Get Started' : 'Next'}
          </button>
        </div>
      </Card>
    </div>
  );
}
