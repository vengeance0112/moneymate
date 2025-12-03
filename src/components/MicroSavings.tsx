import { useState } from 'react';
import Card from './layout/Card';
import { Zap, Check } from 'lucide-react';

interface MicroSavingsProps {
  monthlyAutoSaved: number;
  savingsGoal: number;
}

export default function MicroSavings({ monthlyAutoSaved, savingsGoal }: MicroSavingsProps) {
  const [isEnabled, setIsEnabled] = useState(true);
  const [roundupOption, setRoundupOption] = useState<10 | 50 | 100>(10);

  const progress = (monthlyAutoSaved / savingsGoal) * 100;

  const getRoundupLabel = (option: number) => {
    return option === 10 ? '₹10' : option === 50 ? '₹50' : '₹100';
  };

  const getEstimatedMonthly = () => {
    return Math.floor(roundupOption * 3);
  };

  return (
    <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-l-4 border-blue-500">
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center">
            <Zap className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-[#003366]">Smart Auto Round-Up</h3>
            <p className="text-sm text-gray-600">Save effortlessly on every transaction</p>
          </div>
        </div>

        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={isEnabled}
            onChange={(e) => setIsEnabled(e.target.checked)}
            className="w-5 h-5 rounded accent-blue-600"
          />
          <span className="text-sm font-semibold text-gray-700">{isEnabled ? 'ON' : 'OFF'}</span>
        </label>
      </div>

      {isEnabled && (
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-600">Auto-Saved This Month</p>
              <p className="text-3xl font-bold text-blue-600">₹{monthlyAutoSaved.toLocaleString('en-IN')}</p>
            </div>
            <p className="text-xs text-gray-500">Estimated monthly: ₹{getEstimatedMonthly()}</p>
          </div>

          <div>
            <p className="text-sm font-semibold text-gray-700 mb-3">Round-Up Amount</p>
            <div className="grid grid-cols-3 gap-2">
              {[10, 50, 100].map((option) => (
                <button
                  key={option}
                  onClick={() => setRoundupOption(option as 10 | 50 | 100)}
                  className={`py-2 px-3 rounded-lg font-semibold transition-all ${
                    roundupOption === option
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-white text-gray-700 border border-gray-300 hover:border-blue-500'
                  }`}
                >
                  {getRoundupLabel(option)}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-semibold text-gray-700">Savings Goal Progress</p>
              <p className="text-sm font-bold text-blue-600">{Math.round(progress)}%</p>
            </div>
            <div className="w-full bg-white rounded-full h-4">
              <div
                className="bg-gradient-to-r from-blue-500 to-blue-600 h-4 rounded-full transition-all duration-500 flex items-center justify-end pr-2"
                style={{ width: `${Math.min(progress, 100)}%` }}
              >
                {progress > 20 && <Check className="w-3 h-3 text-white" />}
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              ₹{monthlyAutoSaved.toLocaleString('en-IN')} of ₹{savingsGoal.toLocaleString('en-IN')} goal
            </p>
          </div>

          <div className="bg-white rounded-lg p-3">
            <p className="text-xs text-gray-600">
              💡 <span className="font-semibold">Tip:</span> Round-up by ₹{roundupOption} on each transaction. That's ~{Math.round((roundupOption * 12) / 52)}/week towards your savings!
            </p>
          </div>
        </div>
      )}

      {!isEnabled && (
        <div className="text-center py-4">
          <p className="text-sm text-gray-600 mb-3">Enable to start saving automatically on every transaction</p>
          <button
            onClick={() => setIsEnabled(true)}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Enable Now
          </button>
        </div>
      )}
    </Card>
  );
}
