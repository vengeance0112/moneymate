import { Transaction, Category } from '../types';

export function getCurrentMonthTransactions(transactions: Transaction[]): Transaction[] {
  const now = new Date();
  return transactions.filter(t => {
    return t.date.getMonth() === now.getMonth() && t.date.getFullYear() === now.getFullYear();
  });
}

export function getMonthSpend(transactions: Transaction[]): number {
  return getCurrentMonthTransactions(transactions)
    .filter(t => t.type === 'debit')
    .reduce((sum, t) => sum + t.amount, 0);
}

export function getMonthIncome(transactions: Transaction[]): number {
  return getCurrentMonthTransactions(transactions)
    .filter(t => t.type === 'credit')
    .reduce((sum, t) => sum + t.amount, 0);
}

export function getCategoryBreakdown(transactions: Transaction[]): Record<Category, number> {
  const breakdown: Record<string, number> = {};

  transactions
    .filter(t => t.type === 'debit')
    .forEach(t => {
      breakdown[t.category] = (breakdown[t.category] || 0) + t.amount;
    });

  return breakdown as Record<Category, number>;
}

export function getFilteredTransactions(
  transactions: Transaction[],
  filters: {
    months?: number;
    categories?: Category[];
    channels?: string[];
  }
): Transaction[] {
  let filtered = [...transactions];

  if (filters.months) {
    const cutoffDate = new Date();
    cutoffDate.setMonth(cutoffDate.getMonth() - filters.months);
    filtered = filtered.filter(t => t.date >= cutoffDate);
  }

  if (filters.categories && filters.categories.length > 0) {
    filtered = filtered.filter(t => filters.categories!.includes(t.category));
  }

  if (filters.channels && filters.channels.length > 0) {
    filtered = filtered.filter(t => filters.channels!.includes(t.channel));
  }

  return filtered;
}

export function formatCurrency(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function getWeeklyData(transactions: Transaction[], weeks: number = 8) {
  const now = new Date();
  const weeklyData = [];

  for (let i = weeks - 1; i >= 0; i--) {
    const weekEnd = new Date(now);
    weekEnd.setDate(weekEnd.getDate() - (i * 7));
    const weekStart = new Date(weekEnd);
    weekStart.setDate(weekStart.getDate() - 6);

    const weekTransactions = transactions.filter(t => t.date >= weekStart && t.date <= weekEnd);

    const income = weekTransactions
      .filter(t => t.type === 'credit')
      .reduce((sum, t) => sum + t.amount, 0);

    const spends = weekTransactions
      .filter(t => t.type === 'debit')
      .reduce((sum, t) => sum + t.amount, 0);

    weeklyData.push({
      week: `Week ${weeks - i}`,
      income,
      spends
    });
  }

  return weeklyData;
}
