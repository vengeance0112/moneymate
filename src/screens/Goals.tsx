import { useState } from 'react';
import Card from '../components/layout/Card';
import { Goal } from '../types';
import { formatCurrency } from '../utils/calculations';
import { Target, AlertTriangle, X } from 'lucide-react';

interface GoalsProps {
  goals: Goal[];
  safeToSpend: number;
}

interface AdjustingGoal extends Goal {
  newTarget?: number;
  newSaved?: number;
}

export default function Goals({ goals, safeToSpend }: GoalsProps) {
  const [targetAmount, setTargetAmount] = useState<number>(50000);
  const [monthsToSave, setMonthsToSave] = useState<number>(12);
  const [adjustingGoal, setAdjustingGoal] = useState<AdjustingGoal | null>(null);
  const [adjustedGoals, setAdjustedGoals] = useState<Record<string, AdjustingGoal>>({});

  const monthlyRequired = targetAmount / monthsToSave;
  const isAchievable = monthlyRequired <= safeToSpend;

  const getCurrentGoal = (goal: Goal) => {
    return adjustedGoals[goal.id] || goal;
  };

  const handleAdjustClick = (goal: Goal) => {
    setAdjustingGoal({
      ...goal,
      newTarget: adjustedGoals[goal.id]?.target || goal.target,
      newSaved: adjustedGoals[goal.id]?.saved || goal.saved
    });
  };

  const handleSaveAdjustment = () => {
    if (!adjustingGoal) return;

    const newTarget = adjustingGoal.newTarget || adjustingGoal.target;
    const newSaved = adjustingGoal.newSaved || adjustingGoal.saved;

    setAdjustedGoals(prev => ({
      ...prev,
      [adjustingGoal.id]: {
        ...adjustingGoal,
        target: newTarget,
        saved: newSaved
      }
    }));

    setAdjustingGoal(null);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {goals.map(goal => {
          const currentGoal = getCurrentGoal(goal);
          const progress = (currentGoal.saved / currentGoal.target) * 100;
          const remaining = currentGoal.target - currentGoal.saved;

          return (
            <Card key={goal.id}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#003366]/10 flex items-center justify-center">
                    <Target className="w-5 h-5 text-[#003366]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{goal.name}</h3>
                    <p className="text-xs text-gray-500">Goal</p>
                  </div>
                </div>
              </div>

              <div className="mb-3">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-gray-600">Progress</span>
                  <span className="font-semibold text-[#003366]">{Math.round(progress)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-[#003366] to-[#E30B17] h-3 rounded-full transition-all duration-500"
                    style={{ width: `${Math.min(progress, 100)}%` }}
                  />
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Saved</span>
                  <span className="font-semibold text-green-600">{formatCurrency(currentGoal.saved)}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Target</span>
                  <span className="font-semibold text-gray-900">{formatCurrency(currentGoal.target)}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Remaining</span>
                  <span className="font-semibold text-[#E30B17]">{formatCurrency(remaining)}</span>
                </div>
              </div>

              <button
                onClick={() => handleAdjustClick(goal)}
                className="w-full px-4 py-2 text-sm font-medium text-[#003366] border border-[#003366] rounded-lg hover:bg-[#003366] hover:text-white transition-colors"
              >
                Adjust Plan
              </button>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-lg font-semibold text-[#003366] mb-4">Goal Planner</h3>
          <p className="text-sm text-gray-600 mb-6">Calculate how much you need to save monthly to reach your financial goal.</p>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Target Amount</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">₹</span>
                <input
                  type="number"
                  value={targetAmount}
                  onChange={(e) => setTargetAmount(Number(e.target.value))}
                  className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#003366]"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Months to Save: <span className="font-bold text-[#003366]">{monthsToSave}</span>
              </label>
              <input
                type="range"
                min="1"
                max="36"
                value={monthsToSave}
                onChange={(e) => setMonthsToSave(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>1 month</span>
                <span>36 months</span>
              </div>
            </div>
          </div>
        </Card>

        <Card className={isAchievable ? 'bg-green-50 border-l-4 border-green-500' : 'bg-red-50 border-l-4 border-red-500'}>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Savings Plan</h3>

          <div className="space-y-4">
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <p className="text-sm text-gray-600 mb-1">Monthly Savings Required</p>
              <p className="text-3xl font-bold text-[#003366]">{formatCurrency(Math.round(monthlyRequired))}</p>
            </div>

            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <p className="text-sm text-gray-600 mb-1">Your Safe to Spend</p>
              <p className="text-2xl font-bold text-green-600">{formatCurrency(safeToSpend)}</p>
            </div>

            {!isAchievable && (
              <div className="flex items-start gap-3 p-4 bg-red-100 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-red-900 mb-1">Challenging Target</p>
                  <p className="text-sm text-red-700">
                    This monthly saving exceeds your safe-to-spend buffer. Consider extending the timeline or adjusting your target.
                  </p>
                </div>
              </div>
            )}

            {isAchievable && (
              <div className="flex items-start gap-3 p-4 bg-green-100 rounded-lg">
                <Target className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-green-900 mb-1">Achievable Goal!</p>
                  <p className="text-sm text-green-700">
                    This target fits comfortably within your budget. You'll have {formatCurrency(safeToSpend - monthlyRequired)} left for other expenses.
                  </p>
                </div>
              </div>
            )}
          </div>
        </Card>
      </div>

      {adjustingGoal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-semibold text-[#003366]">Adjust {adjustingGoal.name}</h3>
              <button
                onClick={() => setAdjustingGoal(null)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-6 h-6 text-gray-600" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Target Amount</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">₹</span>
                  <input
                    type="number"
                    value={adjustingGoal.newTarget || adjustingGoal.target}
                    onChange={(e) => setAdjustingGoal({
                      ...adjustingGoal,
                      newTarget: Number(e.target.value)
                    })}
                    className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#003366]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Amount Saved</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">₹</span>
                  <input
                    type="number"
                    value={adjustingGoal.newSaved || adjustingGoal.saved}
                    onChange={(e) => setAdjustingGoal({
                      ...adjustingGoal,
                      newSaved: Number(e.target.value)
                    })}
                    className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#003366]"
                  />
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4 mt-6">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">New Target:</span>
                    <span className="font-semibold text-gray-900">{formatCurrency(adjustingGoal.newTarget || adjustingGoal.target)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">New Saved:</span>
                    <span className="font-semibold text-green-600">{formatCurrency(adjustingGoal.newSaved || adjustingGoal.saved)}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-gray-200">
                    <span className="text-gray-600">Remaining:</span>
                    <span className="font-semibold text-[#E30B17]">
                      {formatCurrency((adjustingGoal.newTarget || adjustingGoal.target) - (adjustingGoal.newSaved || adjustingGoal.saved))}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setAdjustingGoal(null)}
                  className="flex-1 px-4 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveAdjustment}
                  className="flex-1 px-4 py-2 text-sm font-medium text-white bg-[#003366] rounded-lg hover:bg-[#004080] transition-colors"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
