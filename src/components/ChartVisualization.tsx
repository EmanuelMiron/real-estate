import React from 'react';

interface BarChartProps {
  data: { label: string; value: number; color: string }[];
  maxValue: number;
}

const BarChart: React.FC<BarChartProps> = ({ data, maxValue }) => {
  return (
    <div className="w-full">
      {data.map((item, index) => (
        <div key={index} className="mb-3">
          <div className="flex justify-between text-sm mb-1">
            <span className="font-medium">{item.label}</span>
            <span>${item.value.toLocaleString()}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div
              className={`h-2.5 rounded-full ${item.color}`}
              style={{ width: `${(item.value / maxValue) * 100}%` }}
            ></div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BarChart;