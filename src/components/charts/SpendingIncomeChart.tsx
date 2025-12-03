import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface SpendingIncomeChartProps {
  data: Array<{
    week: string;
    income: number;
    spends: number;
  }>;
}

export default function SpendingIncomeChart({ data }: SpendingIncomeChartProps) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis dataKey="week" stroke="#666" />
        <YAxis stroke="#666" />
        <Tooltip
          formatter={(value: number) => `₹${value.toLocaleString('en-IN')}`}
          contentStyle={{ borderRadius: '8px', border: '1px solid #e0e0e0' }}
        />
        <Legend />
        <Line
          type="monotone"
          dataKey="income"
          stroke="#10b981"
          strokeWidth={2}
          name="Income"
          dot={{ fill: '#10b981', r: 4 }}
        />
        <Line
          type="monotone"
          dataKey="spends"
          stroke="#E30B17"
          strokeWidth={2}
          name="Spends"
          dot={{ fill: '#E30B17', r: 4 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
