import Card from '../components/layout/Card';
import SpendingIncomeChart from '../components/charts/SpendingIncomeChart';
import CategoryPieChart from '../components/charts/CategoryPieChart';
import MicroSavings from '../components/MicroSavings';
import { Transaction } from '../types';
import { getMonthSpend, getCategoryBreakdown, getWeeklyData, formatCurrency, getCurrentMonthTransactions } from '../utils/calculations';
import { monthlyForecasts } from '../mockData';
import { TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface OverviewProps {
  transactions: Transaction[];
}

const CATEGORY_COLORS: Record<string, string> = {
  Food: 'bg-orange-100 text-orange-700 border-orange-200',
  Rent: 'bg-purple-100 text-purple-700 border-purple-200',
  Shopping: 'bg-pink-100 text-pink-700 border-pink-200',
  Transport: 'bg-blue-100 text-blue-700 border-blue-200',
  Bills: 'bg-teal-100 text-teal-700 border-teal-200',
  Investments: 'bg-green-100 text-green-700 border-green-200',
  Entertainment: 'bg-rose-100 text-rose-700 border-rose-200',
  Other: 'bg-gray-100 text-gray-700 border-gray-200'
};

export default function Overview({ transactions }: OverviewProps) {
  const monthSpend = getMonthSpend(transactions);
  const currentForecast = monthlyForecasts[0];
  const categoryBreakdown = getCategoryBreakdown(getCurrentMonthTransactions(transactions));
  const weeklyData = getWeeklyData(transactions);

  const essentials = (categoryBreakdown.Rent || 0) + (categoryBreakdown.Bills || 0);
  const fixedSavings = categoryBreakdown.Investments || 0;
  const safeToSpend = currentForecast.projectedIncome - essentials - fixedSavings - 10000;

  const recentTransactions = transactions.slice(0, 7);

  const topCategories = Object.entries(categoryBreakdown)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  const totalSpend = Object.values(categoryBreakdown).reduce((sum, val) => sum + val, 0);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <Card>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Current Balance</p>
              <h3 className="text-3xl font-bold text-[#003366]">{formatCurrency(72540)}</h3>
              <p className="text-xs text-green-600 mt-2 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" /> Up 12% vs last month
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <div>
            <p className="text-sm text-gray-600 mb-1">Month Spend</p>
            <h3 className="text-3xl font-bold text-[#E30B17]">{formatCurrency(monthSpend)}</h3>
            <p className="text-xs text-gray-500 mt-2">Current month debits</p>
          </div>
        </Card>

        <Card>
          <div>
            <p className="text-sm text-gray-600 mb-1">Predicted Month Spend</p>
            <h3 className="text-3xl font-bold text-[#003366]">{formatCurrency(currentForecast.projectedSpends)}</h3>
            <p className="text-xs text-gray-500 mt-2">Forecast for {currentForecast.monthName}</p>
          </div>
        </Card>

        <Card>
          <div>
            <p className="text-sm text-gray-600 mb-1">Safe To Spend</p>
            <h3 className="text-3xl font-bold text-green-600">{formatCurrency(safeToSpend)}</h3>
            <p className="text-xs text-gray-500 mt-2">After essentials & savings</p>
          </div>
        </Card>
      </div>

      <MicroSavings monthlyAutoSaved={2340} savingsGoal={5000} />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <Card className="xl:col-span-2">
          <h3 className="text-lg font-semibold text-[#003366] mb-4">Spending vs Income</h3>
          <SpendingIncomeChart data={weeklyData} />
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-[#003366] mb-4">Category Breakdown</h3>
          <CategoryPieChart data={categoryBreakdown} />
          <div className="mt-6 space-y-3">
            {topCategories.map(([category, amount]) => (
              <div key={category} className="flex items-center justify-between">
                <span className="text-sm text-gray-700">{category}</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-gray-900">{formatCurrency(amount)}</span>
                  <span className="text-xs text-gray-500">
                    ({Math.round((amount / totalSpend) * 100)}%)
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <h3 className="text-lg font-semibold text-[#003366] mb-4">Recent Transactions</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left text-xs font-semibold text-gray-600 pb-3">Date</th>
                <th className="text-left text-xs font-semibold text-gray-600 pb-3">Category</th>
                <th className="text-left text-xs font-semibold text-gray-600 pb-3">Description</th>
                <th className="text-left text-xs font-semibold text-gray-600 pb-3">Channel</th>
                <th className="text-right text-xs font-semibold text-gray-600 pb-3">Amount</th>
              </tr>
            </thead>
            <tbody>
              {recentTransactions.map((txn) => (
                <tr key={txn.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="py-3 text-sm text-gray-700">
                    {txn.date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                  </td>
                  <td className="py-3">
                    <span className={`text-xs px-2 py-1 rounded-full border ${CATEGORY_COLORS[txn.category]}`}>
                      {txn.category}
                    </span>
                  </td>
                  <td className="py-3 text-sm text-gray-700">{txn.description}</td>
                  <td className="py-3 text-sm text-gray-500">{txn.channel}</td>
                  <td className={`py-3 text-sm text-right font-semibold ${txn.type === 'credit' ? 'text-green-600' : 'text-red-600'}`}>
                    <div className="flex items-center justify-end gap-1">
                      {txn.type === 'credit' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                      {formatCurrency(txn.amount)}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
