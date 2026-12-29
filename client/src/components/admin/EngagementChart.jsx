import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import Card from '@/components/ui/card';

const BAR_COLORS = ['#2457A6', '#0F766E', '#F2A541', '#17324D', '#718096'];

/**
 * Horizontal bar chart — e.g. course-category popularity or state-level engagement
 * (DESIGN.md admin charts).
 * `data`: [{ name, value }] — demo-labelled in Phase 3.
 */
const EngagementChart = ({ title = 'Engagement by Course Category', data = [], mock = true, height = 300 }) => (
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
        <BarChart data={data} layout="vertical" margin={{ top: 8, right: 16, left: 8, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E3EAF1" horizontal={false} />
          <XAxis type="number" tick={{ fontSize: 12, fill: '#526579' }} tickLine={false} axisLine={false} allowDecimals={false} />
          <YAxis
            type="category"
            dataKey="name"
            width={110}
            tick={{ fontSize: 12, fill: '#526579' }}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip
            cursor={{ fill: 'rgba(36,87,166,0.06)' }}
            contentStyle={{ borderRadius: 14, border: '1px solid #E3EAF1', background: '#fff', fontSize: 13 }}
          />
          <Bar dataKey="value" name="Engagement" radius={[0, 6, 6, 0]} maxBarSize={28}>
            {data.map((entry, i) => (
              <Cell key={entry.name} fill={BAR_COLORS[i % BAR_COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  </Card>
);

export default EngagementChart;
