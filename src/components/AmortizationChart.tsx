import React from 'react';
import { AmortizationEntry } from '../types/mortgage';

interface AmortizationChartProps {
  data: AmortizationEntry[];
  loanTerm: number;
}

const AmortizationChart: React.FC<AmortizationChartProps> = ({ data, loanTerm }) => {
  // We'll show data points for every year
  const interval = loanTerm <= 10 ? 1 : Math.ceil(loanTerm / 10);
  const chartData = data.filter((_, index) => index % (interval * 12) === 0 || index === data.length - 1);
  
  // Find max values for scaling
  const maxEquity = Math.max(...data.map(d => d.equity));
  const maxBalance = Math.max(...data.map(d => d.balance));
  const maxValue = Math.max(maxEquity, maxBalance);

  return (
    <div className="w-full">
      <div className="flex justify-between text-xs text-gray-500 mb-2">
        <span>Year</span>
        <span>Equity</span>
        <span>Balance</span>
      </div>
      
      <div className="space-y-3">
        {chartData.map((entry, index) => {
          const year = Math.floor(entry.month / 12);
          const equityPercent = (entry.equity / maxValue) * 100;
          const balancePercent = (entry.balance / maxValue) * 100;
          
          return (
            <div key={index} className="relative h-8">
              <div className="absolute top-0 left-0 w-12 text-xs text-gray-500">
                {year}
              </div>
              
              <div className="absolute top-0 left-12 right-0">
                {/* Balance bar (starts from the right and moves left) */}
                <div 
                  className="absolute top-0 right-0 h-3 bg-gray-300 rounded-r"
                  style={{ width: `${balancePercent}%` }}
                ></div>
                
                {/* Equity bar (starts from the left and moves right) */}
                <div 
                  className="absolute top-0 left-0 h-3 bg-gold-500 rounded-l"
                  style={{ width: `${equityPercent}%` }}
                ></div>
              </div>
              
              <div className="absolute top-4 right-0 text-xs text-gray-500">
                ${entry.balance.toLocaleString()}
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="flex justify-between mt-4 text-sm">
        <div className="flex items-center">
          <div className="w-3 h-3 bg-gold-500 rounded mr-2"></div>
          <span>Equity</span>
        </div>
        <div className="flex items-center">
          <div className="w-3 h-3 bg-gray-300 rounded mr-2"></div>
          <span>Loan Balance</span>
        </div>
      </div>
    </div>
  );
};

export default AmortizationChart;