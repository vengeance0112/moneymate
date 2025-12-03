import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Category } from '../../types';

interface CategoryPieChartProps {
  data: Record<Category, number>;
}

const COLORS: Record<Category, string> = {
  Food: '#f59e0b',
  Rent: '#8b5cf6',
  Shopping: '#ec4899',
  Transport: '#3b82f6',
  Bills: '#14b8a6',
  Investments: '#10b981',
  Entertainment: '#f43f5e',
  Other: '#6b7280'
};

export default function CategoryPieChart({ data }: CategoryPieChartProps) {
  const chartData = Object.entries(data)
    .filter(([_, value]) => value > 0)
    .map(([name, value]) => ({
      name,
      value
    }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={chartData}
          cx="50%"
          cy="50%"
          labelLine={false}
          outerRadius={100}
          fill="#8884d8"
          dataKey="value"
        >
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[entry.name as Category]} />
          ))}
        </Pie>
        <Tooltip
          formatter={(value: number) => `₹${value.toLocaleString('en-IN')}`}
          contentStyle={{ borderRadius: '8px', border: '1px solid #e0e0e0' }}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}
