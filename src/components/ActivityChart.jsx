import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import '../styles/ActivityChart.css';

const data = [
  { name: 'Mon', blue: 80, teal: 50 },
  { name: 'Tues', blue: 60, teal: 40 },
  { name: 'Wed', blue: 90, teal: 70 },
  { name: 'Thurs', blue: 75, teal: 45 },
  { name: 'Fri', blue: 50, teal: 60 },
  { name: 'Sat', blue: 65, teal: 35 },
  { name: 'Sun', blue: 55, teal: 50 },
];

const ActivityChart = () => {
  return (
    <div className="activity-container">
      <div className="activity-header">
        <h3>Activity</h3>
        <p>3 appointment on this week</p>
      </div>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} barCategoryGap={10}>
          <CartesianGrid vertical={false} stroke="#f0f0f0" />
          <XAxis dataKey="name" tick={{ fill: '#777', fontSize: 12 }} />
          <Tooltip />
          <Bar dataKey="blue" fill="#7B8BE4" radius={[6, 6, 0, 0]} barSize={6} />
          <Bar dataKey="teal" fill="#36D1DC" radius={[6, 6, 0, 0]} barSize={6} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ActivityChart;
