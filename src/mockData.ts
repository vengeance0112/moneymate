import { Transaction, MonthlyForecast, Goal, Category, Channel } from './types';

const categories: Category[] = ['Food', 'Rent', 'Shopping', 'Transport', 'Bills', 'Investments', 'Entertainment', 'Other'];
const channels: Channel[] = ['UPI', 'Card', 'Cash'];

const descriptions: Record<Category, string[]> = {
  Food: ['Zomato order', 'Swiggy delivery', 'Restaurant bill', 'Grocery shopping', 'Café coffee', 'Food delivery'],
  Rent: ['Monthly rent', 'House rent payment', 'Maintenance charges'],
  Shopping: ['Amazon purchase', 'Flipkart order', 'Myntra clothes', 'Electronics', 'Online shopping', 'Retail store'],
  Transport: ['Uber ride', 'Ola cab', 'Petrol', 'Metro card recharge', 'Parking fees', 'Auto rickshaw'],
  Bills: ['Electricity bill', 'Mobile recharge', 'Internet bill', 'DTH recharge', 'Water bill', 'Gas cylinder'],
  Investments: ['Mutual fund SIP', 'Stock purchase', 'FD deposit', 'Gold investment', 'SIP payment'],
  Entertainment: ['Movie tickets', 'Netflix subscription', 'Spotify premium', 'Concert tickets', 'Gaming purchase'],
  Other: ['Medical expenses', 'Gift purchase', 'Donation', 'Miscellaneous', 'Online course']
};

function generateTransactions(): Transaction[] {
  const transactions: Transaction[] = [];
  const now = new Date();

  for (let i = 0; i < 50; i++) {
    const daysAgo = Math.floor(Math.random() * 60);
    const date = new Date(now);
    date.setDate(date.getDate() - daysAgo);

    const category = categories[Math.floor(Math.random() * categories.length)];
    const type: 'debit' | 'credit' = Math.random() > 0.85 ? 'credit' : 'debit';
    const channel = channels[Math.floor(Math.random() * channels.length)];

    let amount: number;
    if (type === 'credit') {
      amount = Math.floor(Math.random() * 50000) + 10000;
    } else {
      switch (category) {
        case 'Rent':
          amount = Math.floor(Math.random() * 5000) + 15000;
          break;
        case 'Investments':
          amount = Math.floor(Math.random() * 3000) + 2000;
          break;
        case 'Food':
          amount = Math.floor(Math.random() * 800) + 200;
          break;
        case 'Shopping':
          amount = Math.floor(Math.random() * 3000) + 500;
          break;
        case 'Transport':
          amount = Math.floor(Math.random() * 300) + 50;
          break;
        case 'Bills':
          amount = Math.floor(Math.random() * 1500) + 500;
          break;
        case 'Entertainment':
          amount = Math.floor(Math.random() * 1000) + 200;
          break;
        default:
          amount = Math.floor(Math.random() * 1000) + 100;
      }
    }

    const descList = type === 'credit' ? ['Salary credited', 'Bonus received', 'Refund received', 'Freelance payment'] : descriptions[category];
    const description = descList[Math.floor(Math.random() * descList.length)];

    transactions.push({
      id: `txn_${i}`,
      date,
      category,
      type,
      amount,
      description,
      channel
    });
  }

  return transactions.sort((a, b) => b.date.getTime() - a.date.getTime());
}

export const mockTransactions = generateTransactions();

export const monthlyForecasts: MonthlyForecast[] = [
  {
    monthName: 'December 2025',
    projectedSpends: 45000,
    projectedIncome: 65000,
    projectedSavings: 20000
  },
  {
    monthName: 'January 2026',
    projectedSpends: 42000,
    projectedIncome: 65000,
    projectedSavings: 23000
  },
  {
    monthName: 'February 2026',
    projectedSpends: 44000,
    projectedIncome: 65000,
    projectedSavings: 21000
  }
];

export const mockGoals: Goal[] = [
  {
    id: 'goal_1',
    name: 'New Phone',
    target: 40000,
    saved: 18000
  },
  {
    id: 'goal_2',
    name: 'Emergency Fund',
    target: 100000,
    saved: 35000
  },
  {
    id: 'goal_3',
    name: 'Travel',
    target: 25000,
    saved: 5000
  }
];
