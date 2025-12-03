export type TransactionType = 'debit' | 'credit';
export type Category = 'Food' | 'Rent' | 'Shopping' | 'Transport' | 'Bills' | 'Investments' | 'Entertainment' | 'Other';
export type Channel = 'UPI' | 'Card' | 'Cash';

export interface Transaction {
  id: string;
  date: Date;
  category: Category;
  type: TransactionType;
  amount: number;
  description: string;
  channel: Channel;
}

export interface MonthlyForecast {
  monthName: string;
  projectedSpends: number;
  projectedIncome: number;
  projectedSavings: number;
}

export interface Goal {
  id: string;
  name: string;
  target: number;
  saved: number;
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

export type TabType = 'overview' | 'insights' | 'goals' | 'buyvsWait' | 'chat';
