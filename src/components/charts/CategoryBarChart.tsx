import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Category } from '../../types';

interface CategoryBarChartProps {
  data: Record<Category, number>;
}

export default function CategoryBarChart({ data }: CategoryBarChartProps) {
  const chartData = Object.entries(data)
    .filter(([_, value]) => value > 0)
    .map(([name, value]) => ({
      name,
      amount: value
    }))
    .sort((a, b) => b.amount - a.amount);

  return (
    <ResponsiveContainer width="100%" height={350}>
      <BarChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis dataKey="name" stroke="#666" />
        <YAxis stroke="#666" />
        <Tooltip
          formatter={(value: number) => `₹${value.toLocaleString('en-IN')}`}
          contentStyle={{ borderRadius: '8px', border: '1px solid #e0e0e0' }}
        />
        <Bar dataKey="amount" fill="#003366" radius={[8, 8, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
