import { ShoppingBag, PiggyBank, TrendingUp, Shield } from 'lucide-react';

interface QuickActionButtonsProps {
  onActionClick: (action: string, prompt: string) => void;
}

export default function QuickActionButtons({ onActionClick }: QuickActionButtonsProps) {
  const actions = [
    {
      id: 'buy',
      label: 'Should I buy _____?',
      prompt: 'Should I buy a new laptop? It costs ₹80,000.',
      icon: ShoppingBag,
      color: 'text-orange-600 bg-orange-50 hover:bg-orange-100'
    },
    {
      id: 'save',
      label: 'How much should I save?',
      prompt: 'How much should I save each month to reach my goals?',
      icon: PiggyBank,
      color: 'text-green-600 bg-green-50 hover:bg-green-100'
    },
    {
      id: 'spending',
      label: 'Where is my money going?',
      prompt: 'Where is my money going? Analyze my spending habits.',
      icon: TrendingUp,
      color: 'text-blue-600 bg-blue-50 hover:bg-blue-100'
    },
    {
      id: 'buffer',
      label: 'What is my safe-to-spend limit?',
      prompt: 'What is my safe-to-spend limit and how do I calculate it?',
      icon: Shield,
      color: 'text-red-600 bg-red-50 hover:bg-red-100'
    }
  ];

  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold text-gray-700 mb-3">Quick actions:</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {actions.map(action => {
          const Icon = action.icon;
          return (
            <button
              key={action.id}
              onClick={() => onActionClick(action.id, action.prompt)}
              className={`flex items-center gap-2 px-4 py-3 rounded-lg transition-all duration-200 border border-transparent hover:shadow-md active:scale-95 ${action.color}`}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              <span className="text-sm font-medium text-left">{action.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
