import { Pie, PieChart, ResponsiveContainer, Tooltip, Cell, Legend } from 'recharts';
import Card from '@/components/ui/card';

const SENTIMENT_COLORS = {
  Positive: '#16845B',
  Neutral: '#718096',
  Concerned: '#B7791F',
};

/**
 * Donut chart of user feedback sentiment (DESIGN.md admin charts).
 * `data`: [{ name: 'Positive', value: n }, { name: 'Neutral', ... }, { name: 'Concerned', ... }]
 */
const SentimentChart = ({ title = 'Feedback Sentiment', data = [], mock = true, height = 280 }) => (
  <Card>
    <div className="mb-4 flex items-center justify-between gap-3">
      <h3 className="text-base font-semibold text-text-primary">{title}</h3>
      {mock && (
        <span className="rounded-badge bg-accent-amber/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-accent-amber">
          Demo data
        </span>
      )}
    </div>
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius="55%"
            outerRadius="80%"
            paddingAngle={3}
            stroke="#FFFFFF"
          >
            {data.map((entry) => (
              <Cell key={entry.name} fill={SENTIMENT_COLORS[entry.name] || '#2457A6'} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              borderRadius: 14,
              border: '1px solid #E3EAF1',
              background: '#fff',
              fontSize: 13,
            }}
          />
          <Legend
            verticalAlign="bottom"
            iconType="circle"
            formatter={(value) => <span style={{ fontSize: 12, color: '#526579' }}>{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  </Card>
);

export default SentimentChart;
