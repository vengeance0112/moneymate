import { useState, useMemo } from 'react';
import Card from '../components/layout/Card';
import CategoryBarChart from '../components/charts/CategoryBarChart';
import { Transaction, Category, Channel } from '../types';
import { getFilteredTransactions, getCategoryBreakdown } from '../utils/calculations';
import { AlertCircle, TrendingUp, CheckCircle } from 'lucide-react';

interface SpendInsightsProps {
  transactions: Transaction[];
}

const allCategories: Category[] = ['Food', 'Rent', 'Shopping', 'Transport', 'Bills', 'Investments', 'Entertainment', 'Other'];
const allChannels: Channel[] = ['UPI', 'Card', 'Cash'];

export default function SpendInsights({ transactions }: SpendInsightsProps) {
  const [monthFilter, setMonthFilter] = useState<number>(1);
  const [selectedCategories, setSelectedCategories] = useState<Category[]>([]);
  const [selectedChannels, setSelectedChannels] = useState<Channel[]>([]);

  const filteredTransactions = useMemo(() => {
    return getFilteredTransactions(transactions, {
      months: monthFilter,
      categories: selectedCategories.length > 0 ? selectedCategories : undefined,
      channels: selectedChannels.length > 0 ? selectedChannels : undefined
    }).filter(t => t.type === 'debit');
  }, [transactions, monthFilter, selectedCategories, selectedChannels]);

  const categoryBreakdown = useMemo(() => {
    return getCategoryBreakdown(filteredTransactions);
  }, [filteredTransactions]);

  const totalSpend = Object.values(categoryBreakdown).reduce((sum, val) => sum + val, 0);

  const topCategory = Object.entries(categoryBreakdown).sort((a, b) => b[1] - a[1])[0];
  const topCategoryPercent = topCategory ? Math.round((topCategory[1] / totalSpend) * 100) : 0;

  const nonEssentialSpend = (categoryBreakdown.Shopping || 0) + (categoryBreakdown.Entertainment || 0);
  const nonEssentialPercent = Math.round((nonEssentialSpend / totalSpend) * 100);

  const investmentPercent = Math.round(((categoryBreakdown.Investments || 0) / totalSpend) * 100);

  const handleCategoryToggle = (category: Category) => {
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const handleChannelToggle = (channel: Channel) => {
    setSelectedChannels(prev =>
      prev.includes(channel)
        ? prev.filter(c => c !== channel)
        : [...prev, channel]
    );
  };

  const handleReset = () => {
    setMonthFilter(1);
    setSelectedCategories([]);
    setSelectedChannels([]);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <div className="lg:col-span-1 space-y-4">
        <Card>
          <h3 className="font-semibold text-[#003366] mb-4">Filters</h3>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Time Period</label>
            <select
              value={monthFilter}
              onChange={(e) => setMonthFilter(Number(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#003366]"
            >
              <option value={1}>This Month</option>
              <option value={2}>Last 2 Months</option>
              <option value={3}>Last 3 Months</option>
            </select>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Categories</label>
            <div className="space-y-2">
              {allCategories.map(category => (
                <label key={category} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(category)}
                    onChange={() => handleCategoryToggle(category)}
                    className="rounded text-[#003366] focus:ring-[#003366]"
                  />
                  <span className="text-sm text-gray-700">{category}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Channel</label>
            <div className="space-y-2">
              {allChannels.map(channel => (
                <label key={channel} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedChannels.includes(channel)}
                    onChange={() => handleChannelToggle(channel)}
                    className="rounded text-[#003366] focus:ring-[#003366]"
                  />
                  <span className="text-sm text-gray-700">{channel}</span>
                </label>
              ))}
            </div>
          </div>

          <button
            onClick={handleReset}
            className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
          >
            Reset Filters
          </button>
        </Card>
      </div>

      <div className="lg:col-span-3 space-y-6">
        <Card className="bg-blue-50 border-l-4 border-[#003366]">
          <div className="flex items-start gap-3">
            <TrendingUp className="w-5 h-5 text-[#003366] mt-0.5" />
            <div>
              <h4 className="font-semibold text-[#003366] mb-1">Key Insights</h4>
              <p className="text-sm text-gray-700">
                {topCategory && `${topCategory[0]} spending is ${topCategoryPercent}% of your total this period.`}
                {topCategoryPercent > 25 && ' This is higher than typical.'}
              </p>
            </div>
          </div>
        </Card>

        <Card className={nonEssentialPercent > 30 ? 'bg-yellow-50 border-l-4 border-yellow-500' : 'bg-green-50 border-l-4 border-green-500'}>
          <div className="flex items-start gap-3">
            {nonEssentialPercent > 30 ? (
              <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
            ) : (
              <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
            )}
            <div>
              <h4 className="font-semibold text-gray-900 mb-1">Behavioural Flags</h4>
              {nonEssentialPercent > 30 ? (
                <p className="text-sm text-gray-700">
                  Non-essential spending (Shopping + Entertainment) is {nonEssentialPercent}% of total. Consider reducing discretionary expenses.
                </p>
              ) : (
                <p className="text-sm text-gray-700">
                  Great job! Your non-essential spending is well controlled at {nonEssentialPercent}% of total.
                </p>
              )}
              {investmentPercent >= 10 && (
                <p className="text-sm text-green-700 mt-2">
                  ✓ Excellent! Your investment allocation is {investmentPercent}%, meeting the recommended 10% threshold.
                </p>
              )}
            </div>
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-[#003366] mb-4">Spend by Category</h3>
          <CategoryBarChart data={categoryBreakdown} />
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-[#003366] mb-4">Category Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(categoryBreakdown)
              .filter(([_, amount]) => amount > 0)
              .sort((a, b) => b[1] - a[1])
              .map(([category, amount]) => {
                const percent = Math.round((amount / totalSpend) * 100);
                return (
                  <div key={category} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-gray-900">{category}</h4>
                      <span className="text-sm text-gray-600">{percent}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                      <div
                        className="bg-[#003366] h-2 rounded-full transition-all duration-300"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                    <p className="text-lg font-bold text-[#E30B17]">₹{amount.toLocaleString('en-IN')}</p>
                  </div>
                );
              })}
          </div>
        </Card>
      </div>
    </div>
  );
}
