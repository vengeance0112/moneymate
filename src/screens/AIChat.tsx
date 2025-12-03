import { useState } from 'react';
import Card from '../components/layout/Card';
import QuickActionButtons from '../components/QuickActionButtons';
import { ChatMessage, Transaction } from '../types';
import { formatCurrency, getCategoryBreakdown, getCurrentMonthTransactions } from '../utils/calculations';
import { Send, Bot, User, Sparkles } from 'lucide-react';

interface AIChatProps {
  transactions: Transaction[];
  safeToSpend: number;
}

export default function AIChat({ transactions, safeToSpend }: AIChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      text: 'Hi, I\'m MoneyMate. I predict, plan and help you prosper. Ask me anything!',
      sender: 'ai',
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');

  const categoryBreakdown = getCategoryBreakdown(getCurrentMonthTransactions(transactions));
  const topCategory = Object.entries(categoryBreakdown).sort((a, b) => b[1] - a[1])[0];
  const totalSpend = Object.values(categoryBreakdown).reduce((sum, val) => sum + val, 0);
  const todayTransactions = transactions.filter(t => {
    const today = new Date();
    return t.date.toDateString() === today.toDateString();
  });
  const todaySpend = todayTransactions
    .filter(t => t.type === 'debit')
    .reduce((sum, t) => sum + t.amount, 0);

  const generateAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes('bike') || lowerMessage.includes('tv') || lowerMessage.includes('phone') || lowerMessage.includes('laptop')) {
      const nonEssential = (categoryBreakdown.Shopping || 0) + (categoryBreakdown.Entertainment || 0);
      const nonEssentialPercent = Math.round((nonEssential / totalSpend) * 100);
      return `This looks like a high-value purchase. Based on your current non-essential spend share of ${nonEssentialPercent}%, I recommend waiting 2-3 months and saving gradually. This way you can maintain your financial buffer and potentially get a better deal during sales!`;
    }

    if (lowerMessage.includes('save') || lowerMessage.includes('saving')) {
      return `Great question! With your current safe-to-spend amount of ${formatCurrency(safeToSpend)}, you can comfortably save around ${formatCurrency(Math.round(safeToSpend * 0.3))} per month. I recommend setting up a goal in the Goals section to track your progress automatically.`;
    }

    if (lowerMessage.includes('spend') || lowerMessage.includes('money') || lowerMessage.includes('where')) {
      if (topCategory) {
        const [category, amount] = topCategory;
        const percent = Math.round((amount / totalSpend) * 100);
        return `Your top spending category this month is ${category} at ${formatCurrency(amount)}, which is ${percent}% of your total spending. ${percent > 25 ? 'This is quite high - consider if there are ways to optimize this.' : 'This seems reasonable!'}`;
      }
    }

    if (lowerMessage.includes('invest') || lowerMessage.includes('investment')) {
      const investmentAmount = categoryBreakdown.Investments || 0;
      const investmentPercent = Math.round((investmentAmount / totalSpend) * 100);
      return `You're currently investing ${formatCurrency(investmentAmount)} per month (${investmentPercent}% of spending). Financial experts recommend investing at least 10% of your income. ${investmentPercent >= 10 ? 'Great job meeting this goal!' : 'Consider increasing this gradually to build long-term wealth.'}`;
    }

    if (lowerMessage.includes('budget') || lowerMessage.includes('control')) {
      return `Your current safe-to-spend buffer is ${formatCurrency(safeToSpend)}. To maintain healthy finances, try the 50-30-20 rule: 50% for needs, 30% for wants, and 20% for savings and investments.`;
    }

    return `Based on your spending patterns, here's a quick tip: Your safe-to-spend amount is ${formatCurrency(safeToSpend)}. Focus on keeping non-essential spending (Shopping + Entertainment) below 30% of your total for optimal financial health!`;
  };

  const handleSend = () => {
    if (!inputText.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');

    setTimeout(() => {
      const aiResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: generateAIResponse(inputText),
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiResponse]);
    }, 500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleQuickAction = (_action: string, prompt: string) => {
    setInputText(prompt);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-12rem)]">
      <div className="lg:col-span-2 flex flex-col">
        <Card className="flex-1 flex flex-col" hover={false}>
          <h3 className="text-xl font-semibold text-[#003366] mb-4">AI Money Chat</h3>

          <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex items-start gap-3 ${message.sender === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${message.sender === 'ai' ? 'bg-[#003366]' : 'bg-[#E30B17]'}`}>
                  {message.sender === 'ai' ? (
                    <Bot className="w-5 h-5 text-white" />
                  ) : (
                    <User className="w-5 h-5 text-white" />
                  )}
                </div>
                <div
                  className={`max-w-[80%] px-4 py-3 rounded-2xl ${
                    message.sender === 'ai'
                      ? 'bg-gray-100 text-gray-900'
                      : 'bg-[#003366] text-white'
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                  <p className={`text-xs mt-1 ${message.sender === 'ai' ? 'text-gray-500' : 'text-white/70'}`}>
                    {message.timestamp.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask MoneyMate anything..."
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#003366]"
            />
            <button
              onClick={handleSend}
              className="px-6 py-3 bg-[#003366] text-white rounded-lg hover:bg-[#004080] transition-colors flex items-center gap-2"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </Card>
      </div>

      <div className="space-y-4">
        <Card>
          <h4 className="font-semibold text-[#003366] mb-4">Today's Snapshot</h4>
          <div className="space-y-3">
            <div>
              <p className="text-sm text-gray-600">Safe to Spend</p>
              <p className="text-2xl font-bold text-green-600">{formatCurrency(safeToSpend)}</p>
            </div>
            <div className="border-t border-gray-200 pt-3">
              <p className="text-sm text-gray-600">Spent Today</p>
              <p className="text-xl font-bold text-[#E30B17]">{formatCurrency(todaySpend)}</p>
            </div>
          </div>
        </Card>

        <Card>
          <h4 className="font-semibold text-[#003366] mb-4">Top Category This Month</h4>
          {topCategory ? (
            <div>
              <p className="text-lg font-semibold text-gray-900 mb-1">{topCategory[0]}</p>
              <p className="text-2xl font-bold text-[#003366] mb-2">{formatCurrency(topCategory[1])}</p>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-[#003366] h-2 rounded-full transition-all duration-300"
                  style={{ width: `${Math.round((topCategory[1] / totalSpend) * 100)}%` }}
                />
              </div>
              <p className="text-xs text-gray-500 mt-2">
                {Math.round((topCategory[1] / totalSpend) * 100)}% of total spending
              </p>
            </div>
          ) : (
            <p className="text-gray-500">No spending data yet</p>
          )}
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-l-4 border-purple-500">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-purple-600" />
            <h4 className="font-semibold text-purple-900">AI Personality</h4>
          </div>
          <p className="text-sm text-gray-700 leading-relaxed mb-4">
            I'm MoneyMate - your financial companion. I use smart algorithms to predict trends, help you plan wisely, and guide you towards financial prosperity. Let's make your money work better for you!
          </p>
          <QuickActionButtons onActionClick={handleQuickAction} />
        </Card>
      </div>
    </div>
  );
}
