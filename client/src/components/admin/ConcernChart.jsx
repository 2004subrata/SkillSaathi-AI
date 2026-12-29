import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import Card from '@/components/ui/card';

/**
 * Vertical bar chart of parental concern categories (DESIGN.md admin charts).
 * Expects `data`: [{ name, value }] — clearly-labelled demo data in Phase 3.
 */
const ConcernChart = ({ title = 'Top Parental Concerns', data = [], mock = true, height = 280 }) => (
  <Card>
    <div className="mb-4 flex items-center justify-between gap-3">
      <div>
        <h3 className="text-base font-semibold text-text-primary">{title}</h3>
        {mock && (
          <p className="text-xs text-text-muted">
            Sample data shown for preview — live analytics land in a later phase.
          </p>
        )}
      </div>
    </div>
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E3EAF1" vertical={false} />
          <XAxis
            dataKey="name"
            tick={{ fontSize: 12, fill: '#526579' }}
            tickLine={false}
            axisLine={{ stroke: '#E3EAF1' }}
          />
          <YAxis
            tick={{ fontSize: 12, fill: '#526579' }}
            tickLine={false}
            axisLine={false}
            allowDecimals={false}
          />
          <Tooltip
            cursor={{ fill: 'rgba(36,87,166,0.06)' }}
            contentStyle={{
              borderRadius: 14,
              border: '1px solid #E3EAF1',
              background: '#fff',
              fontSize: 13,
            }}
          />
          <Bar dataKey="value" name="Mentions" fill="#2457A6" radius={[6, 6, 0, 0]} maxBarSize={48} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  </Card>
);

export default ConcernChart;
