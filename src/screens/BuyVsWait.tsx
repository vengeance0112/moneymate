import { useState } from 'react';
import Card from '../components/layout/Card';
import XAIExplanation from '../components/XAIExplanation';
import FinancialImpactCard from '../components/FinancialImpactCard';
import { formatCurrency } from '../utils/calculations';
import { ShoppingCart, Clock, TrendingDown, AlertCircle, CheckCircle } from 'lucide-react';

interface BuyVsWaitProps {
  safeToSpend: number;
}

export default function BuyVsWait({ safeToSpend }: BuyVsWaitProps) {
  const [itemName, setItemName] = useState<string>('');
  const [price, setPrice] = useState<number>(30000);
  const [waitMonths, setWaitMonths] = useState<number>(3);
  const [discount, setDiscount] = useState<number>(10);
  const [importance, setImportance] = useState<number>(50);

  const priceAfterDiscount = price * (1 - discount / 100);
  const impactNow = (price / safeToSpend) * 100;
  const savingsNeeded = priceAfterDiscount / waitMonths;
  const impactLater = (savingsNeeded / safeToSpend) * 100;

  const getRiskLevel = (impact: number): { level: string; color: string; icon: JSX.Element } => {
    if (impact > 80) return {
      level: 'High Risk',
      color: 'text-red-600 bg-red-50 border-red-200',
      icon: <AlertCircle className="w-5 h-5" />
    };
    if (impact > 50) return {
      level: 'Moderate Risk',
      color: 'text-yellow-600 bg-yellow-50 border-yellow-200',
      icon: <AlertCircle className="w-5 h-5" />
    };
    return {
      level: 'Low Risk',
      color: 'text-green-600 bg-green-50 border-green-200',
      icon: <CheckCircle className="w-5 h-5" />
    };
  };

  const riskNow = getRiskLevel(impactNow);
  const riskLater = getRiskLevel(impactLater);

  const getRecommendation = () => {
    if (riskNow.level === 'High Risk' && (riskLater.level === 'Low Risk' || riskLater.level === 'Moderate Risk')) {
      return {
        text: `Better to wait. Delaying by ${waitMonths} months keeps your buffer healthy and saves you ${formatCurrency(price - priceAfterDiscount)}.`,
        action: 'wait'
      };
    }
    if (riskNow.level === 'Low Risk') {
      return {
        text: 'Buying now is financially comfortable. Your budget can handle this purchase without stress.',
        action: 'buy'
      };
    }
    if (importance > 70) {
      return {
        text: 'This seems important to you. Consider waiting to get a better deal while maintaining financial stability.',
        action: 'wait'
      };
    }
    return {
      text: 'Moderate financial impact. If this is a want rather than a need, waiting would be wiser.',
      action: 'neutral'
    };
  };

  const recommendation = getRecommendation();

  return (
    <div className="space-y-6">
      <Card>
        <h3 className="text-xl font-semibold text-[#003366] mb-4">Purchase Simulator</h3>
        <p className="text-sm text-gray-600 mb-6">
          Analyze whether to buy now or wait for a better deal while maintaining financial health.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Item Name</label>
            <input
              type="text"
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              placeholder="e.g., Smartphone, TV, Bike"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#003366]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Price</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">₹</span>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#003366]"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Wait Period: <span className="font-bold text-[#003366]">{waitMonths} months</span>
            </label>
            <input
              type="range"
              min="1"
              max="12"
              value={waitMonths}
              onChange={(e) => setWaitMonths(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>1 month</span>
              <span>12 months</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Expected Discount</label>
            <select
              value={discount}
              onChange={(e) => setDiscount(Number(e.target.value))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#003366]"
            >
              <option value={0}>0% (No discount)</option>
              <option value={5}>5%</option>
              <option value={10}>10%</option>
              <option value={15}>15%</option>
              <option value={20}>20%</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Importance: <span className="font-bold text-[#003366]">{importance > 60 ? 'Need' : importance > 30 ? 'Want' : 'Nice to Have'}</span>
            </label>
            <input
              type="range"
              min="0"
              max="100"
              value={importance}
              onChange={(e) => setImportance(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>Nice to Have</span>
              <span>Want</span>
              <span>Need</span>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border-l-4 border-[#E30B17]">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-[#E30B17]/10 flex items-center justify-center">
              <ShoppingCart className="w-6 h-6 text-[#E30B17]" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900">Buy Now</h3>
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-600 mb-1">Out of Pocket</p>
              <p className="text-3xl font-bold text-[#003366]">{formatCurrency(price)}</p>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-1">Budget Impact</p>
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-[#E30B17] h-3 rounded-full transition-all duration-300"
                    style={{ width: `${Math.min(impactNow, 100)}%` }}
                  />
                </div>
                <span className="text-sm font-semibold">{Math.round(impactNow)}%</span>
              </div>
              <p className="text-xs text-gray-500 mt-1">of safe-to-spend buffer</p>
            </div>

            <div className={`flex items-center gap-2 px-4 py-3 rounded-lg border ${riskNow.color}`}>
              {riskNow.icon}
              <span className="font-semibold">{riskNow.level}</span>
            </div>

            <div className="pt-2 border-t border-gray-200">
              <p className="text-sm text-gray-600">Remaining buffer after purchase</p>
              <p className="text-lg font-bold text-gray-900">{formatCurrency(Math.max(0, safeToSpend - price))}</p>
            </div>
          </div>
        </Card>

        <Card className="border-l-4 border-green-600">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
              <Clock className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900">Wait {waitMonths} Months</h3>
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-600 mb-1">Out of Pocket (with {discount}% off)</p>
              <div className="flex items-center gap-2">
                <p className="text-3xl font-bold text-green-600">{formatCurrency(priceAfterDiscount)}</p>
                <TrendingDown className="w-5 h-5 text-green-600" />
              </div>
              <p className="text-sm text-green-600">Save {formatCurrency(price - priceAfterDiscount)}</p>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-1">Monthly Savings Needed</p>
              <p className="text-xl font-bold text-[#003366]">{formatCurrency(savingsNeeded)}</p>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-1">Budget Impact</p>
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-green-600 h-3 rounded-full transition-all duration-300"
                    style={{ width: `${Math.min(impactLater, 100)}%` }}
                  />
                </div>
                <span className="text-sm font-semibold">{Math.round(impactLater)}%</span>
              </div>
              <p className="text-xs text-gray-500 mt-1">per month impact</p>
            </div>

            <div className={`flex items-center gap-2 px-4 py-3 rounded-lg border ${riskLater.color}`}>
              {riskLater.icon}
              <span className="font-semibold">{riskLater.level}</span>
            </div>
          </div>
        </Card>
      </div>

      <XAIExplanation
        recommendation={recommendation.action as 'buy' | 'wait' | 'neutral'}
        metrics={{
          rentPercent: 32,
          safeToSpendBuffer: Math.max(0, safeToSpend - price),
          budgetImpact: Math.round(impactNow),
          investmentPercent: 12,
          riskLevel: riskNow.level as 'Low Risk' | 'Moderate Risk' | 'High Risk'
        }}
        itemPrice={price}
        waitMonths={waitMonths}
        discountPercent={discount}
      />

      {recommendation.action === 'wait' && (
        <FinancialImpactCard
          bufferBefore={safeToSpend}
          bufferAfter={safeToSpend + Math.round((priceAfterDiscount / waitMonths) * waitMonths * 0.8)}
          savings={price - priceAfterDiscount}
          waitMonths={waitMonths}
        />
      )}
    </div>
  );
}
