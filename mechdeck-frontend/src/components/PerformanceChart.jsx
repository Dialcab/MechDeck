import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine } from "recharts";

function PerformanceChart() {

  const TempData = [
    { quiz: 'Quiz 1', date: 'Jan 1', score: 70 },
    { quiz: 'Quiz 2', date: 'Jan 2', score: 75 },
    { quiz: 'Quiz 3', date: 'Jan 3', score: 65 },
    { quiz: 'Quiz 4', date: 'Jan 4', score: 80 },
    { quiz: 'Quiz 5', date: 'Jan 5', score: 90 },
  ];

  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={TempData}>
          <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.15} vertical={false} />
          <XAxis dataKey="date" />
          <YAxis
            domain={[0, 100]}
            ticks={[0, 25, 50, 75, 100]}
            tickFormatter={(value) => `${value}%`}
            tick={{ fontSize: 12 }}
          />
          <Tooltip formatter={(value) => `${value}%`} />
          <Area type="monotone" dataKey="score" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.2} />
          <ReferenceLine
            y={75}
            stroke="#10b981"
            strokeDasharray="6 4"
            label={{ value: "Passing 70%", position: "insideBottomRight", fill: "#10b981", fontSize: 12 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default PerformanceChart;