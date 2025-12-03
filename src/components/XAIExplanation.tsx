import { Lightbulb, TrendingDown, AlertCircle, CheckCircle } from 'lucide-react';

interface XAIExplanationProps {
  recommendation: 'buy' | 'wait' | 'neutral';
  metrics: {
    rentPercent: number;
    safeToSpendBuffer: number;
    budgetImpact: number;
    investmentPercent: number;
    riskLevel: 'Low Risk' | 'Moderate Risk' | 'High Risk';
  };
  itemPrice: number;
  waitMonths: number;
  discountPercent: number;
}

export default function XAIExplanation({ recommendation, metrics, itemPrice, waitMonths, discountPercent }: XAIExplanationProps) {
  const savings = itemPrice * (discountPercent / 100);
  const monthlyRequired = (itemPrice * (1 - discountPercent / 100)) / waitMonths;

  const getRiskBgColor = (risk: string) => {
    switch (risk) {
      case 'Low Risk':
        return 'bg-green-50';
      case 'Moderate Risk':
        return 'bg-yellow-50';
      case 'High Risk':
        return 'bg-red-50';
      default:
        return 'bg-gray-50';
    }
  };

  return (
    <div className={`rounded-2xl p-6 border-l-4 ${recommendation === 'wait' ? 'border-green-500 bg-green-50' : recommendation === 'buy' ? 'border-[#E30B17] bg-red-50' : 'border-yellow-500 bg-yellow-50'}`}>
      <div className="flex items-start gap-4">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${recommendation === 'wait' ? 'bg-green-100' : recommendation === 'buy' ? 'bg-[#E30B17]/10' : 'bg-yellow-100'}`}>
          <Lightbulb className={`w-6 h-6 ${recommendation === 'wait' ? 'text-green-600' : recommendation === 'buy' ? 'text-[#E30B17]' : 'text-yellow-600'}`} />
        </div>

        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Why This Recommendation?</h3>

          <div className="bg-white/50 rounded-lg p-4 mb-4 space-y-2 text-sm">
            <div className="flex items-start gap-2">
              <span className="text-[#003366] font-semibold mt-0.5">•</span>
              <span className="text-gray-700">
                Rent expenses = <span className="font-semibold text-gray-900">{metrics.rentPercent}%</span> of total spend (Target: &lt; 30%)
              </span>
            </div>

            <div className="flex items-start gap-2">
              <span className="text-[#003366] font-semibold mt-0.5">•</span>
              <span className="text-gray-700">
                Safe-to-spend buffer after purchase = <span className="font-semibold text-gray-900">₹{metrics.safeToSpendBuffer.toLocaleString('en-IN')}</span>
              </span>
            </div>

            <div className="flex items-start gap-2">
              <span className="text-[#003366] font-semibold mt-0.5">•</span>
              <span className="text-gray-700">
                Budget impact = <span className={`font-semibold ${metrics.budgetImpact > 80 ? 'text-red-600' : metrics.budgetImpact > 50 ? 'text-yellow-600' : 'text-green-600'}`}>{metrics.budgetImpact}% {metrics.riskLevel}</span>
              </span>
            </div>

            {metrics.investmentPercent > 0 && (
              <div className="flex items-start gap-2">
                <span className="text-[#003366] font-semibold mt-0.5">•</span>
                <span className="text-gray-700">
                  Investment allocation = <span className="font-semibold text-gray-900">{metrics.investmentPercent}%</span> {metrics.investmentPercent >= 10 ? '(Healthy!)' : '(Below target)'}
                </span>
              </div>
            )}
          </div>

          {recommendation === 'wait' && (
            <div className={`rounded-lg p-4 border border-green-200 ${getRiskBgColor('Low Risk')}`}>
              <div className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-green-900 mb-1">Recommended: Wait {waitMonths} months</p>
                  <p className="text-sm text-green-800">
                    Save ₹{Math.round(monthlyRequired).toLocaleString('en-IN')}/month to purchase for ₹{Math.round(itemPrice * (1 - discountPercent / 100)).toLocaleString('en-IN')} ({discountPercent}% discount). You'll save ₹{Math.round(savings).toLocaleString('en-IN')} while maintaining financial stability.
                  </p>
                </div>
              </div>
            </div>
          )}

          {recommendation === 'buy' && (
            <div className={`rounded-lg p-4 border border-red-200 ${getRiskBgColor('High Risk')}`}>
              <div className="flex items-start gap-2">
                <AlertCircle className="w-5 h-5 text-[#E30B17] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-red-900 mb-1">Proceed with Caution</p>
                  <p className="text-sm text-red-800">
                    This purchase will use 84% of your buffer. Only consider if this is a critical need. Waiting would preserve your financial safety.
                  </p>
                </div>
              </div>
            </div>
          )}

          {recommendation === 'neutral' && (
            <div className={`rounded-lg p-4 border border-yellow-200 ${getRiskBgColor('Moderate Risk')}`}>
              <div className="flex items-start gap-2">
                <TrendingDown className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-yellow-900 mb-1">Consider Waiting if Possible</p>
                  <p className="text-sm text-yellow-800">
                    Your budget can handle this, but waiting would be wiser. It ensures financial flexibility and you might get a better deal.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
