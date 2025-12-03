import { TrendingUp, ArrowUp } from 'lucide-react';

interface FinancialImpactCardProps {
  bufferBefore: number;
  bufferAfter: number;
  savings: number;
  waitMonths: number;
}

export default function FinancialImpactCard({ bufferBefore, bufferAfter, savings, waitMonths }: FinancialImpactCardProps) {
  const bufferChangePercent = ((bufferBefore - bufferAfter) / bufferBefore) * 100;

  const getHealthColor = (buffer: number) => {
    const healthPercent = (buffer / 50000) * 100;
    if (healthPercent >= 20) return 'text-green-600 bg-green-50 border-green-200';
    if (healthPercent >= 10) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
    return 'text-red-600 bg-red-50 border-red-200';
  };

  const getHealthLabel = (buffer: number) => {
    const healthPercent = (buffer / 50000) * 100;
    if (healthPercent >= 20) return 'Healthy';
    if (healthPercent >= 10) return 'At Risk';
    return 'Vulnerable';
  };

  return (
    <div className="rounded-2xl border-2 border-green-200 bg-gradient-to-br from-green-50 to-emerald-50 p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
          <TrendingUp className="w-6 h-6 text-green-600" />
        </div>
        <h3 className="text-xl font-bold text-gray-900">Financial Impact If You Wait</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg p-4 border border-green-200">
          <p className="text-sm text-gray-600 mb-2">Buffer Change</p>
          <div className="flex items-baseline gap-2">
            <p className="text-2xl font-bold text-green-600">{bufferChangePercent.toFixed(1)}%</p>
            <ArrowUp className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-xs text-gray-500 mt-2">Protected over {waitMonths} months</p>
        </div>

        <div className="bg-white rounded-lg p-4 border border-green-200">
          <p className="text-sm text-gray-600 mb-2">Total Savings</p>
          <p className="text-2xl font-bold text-green-600">₹{Math.round(savings).toLocaleString('en-IN')}</p>
          <p className="text-xs text-gray-500 mt-2">From discount + delayed purchase</p>
        </div>

        <div className={`rounded-lg p-4 border ${getHealthColor(bufferAfter)}`}>
          <p className="text-sm text-gray-600 mb-2">Financial Health</p>
          <p className="text-2xl font-bold">{getHealthLabel(bufferAfter)}</p>
          <p className="text-xs text-gray-500 mt-2">Buffer: ₹{bufferAfter.toLocaleString('en-IN')}</p>
        </div>
      </div>

      <div className="mt-6 p-4 bg-white rounded-lg border border-green-200">
        <p className="text-sm text-gray-700">
          <span className="font-semibold text-green-700">✓ Smart Choice:</span> By waiting {waitMonths} months, you'll save ₹{Math.round(savings).toLocaleString('en-IN')} while increasing your safety buffer from ₹{bufferBefore.toLocaleString('en-IN')} to ₹{bufferAfter.toLocaleString('en-IN')}. That's a {bufferChangePercent.toFixed(1)}% improvement in financial security!
        </p>
      </div>
    </div>
  );
}
