'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Jan', airdrops: 1 },
  { name: 'Feb', airdrops: 3 },
  { name: 'Mar', airdrops: 2 },
  { name: 'Apr', airdrops: 5 },
  { name: 'May', airdrops: 4 },
  { name: 'Jun', airdrops: 6 },
];

const TimelineChart = () => {
  return (
    <div className="bg-black bg-opacity-20 backdrop-blur-md rounded-lg p-6 mt-10 shadow-lg">
      <h3 className="text-lg font-medium text-white mb-4">Airdrop Timeline</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
          <XAxis dataKey="name" stroke="rgba(255, 255, 255, 0.5)" />
          <YAxis stroke="rgba(255, 255, 255, 0.5)" />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(0, 0, 0, 0.8)',
              borderColor: 'rgba(255, 255, 255, 0.2)',
            }}
          />
          <Legend wrapperStyle={{ color: '#fff' }} />
          <Line type="monotone" dataKey="airdrops" stroke="var(--neon-cyan)" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 8 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TimelineChart;
