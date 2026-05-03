import React from 'react';
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface DataPoint {
  day: string;
  hours: number;
}

const data: DataPoint[] = [
  { day: 'Mon', hours: 1.5 },
  { day: 'Tue', hours: 2.0 },
  { day: 'Wed', hours: 0.5 },
  { day: 'Thu', hours: 3.0 },
  { day: 'Fri', hours: 1.8 },
  { day: 'Sat', hours: 0 },
  { day: 'Sun', hours: 4.2 },
];

export const ActivityChart: React.FC = () => {
  return (
    <div className="h-64 w-full p-6 soft-ui-box">
      <h3 className="font-semibold text-lg mb-4 text-gray-700">Learning Activity (Hours)</h3>
      <ResponsiveContainer width="100%" height="80%">
        <AreaChart data={data} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#8A2BE2" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#8A2BE2" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} dy={10} />
          <Tooltip 
            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
          />
          <Area type="monotone" dataKey="hours" stroke="#8A2BE2" strokeWidth={3} fillOpacity={1} fill="url(#colorHours)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
