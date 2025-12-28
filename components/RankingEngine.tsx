import React, { useState } from 'react';
import { RankingWeights } from '../types';
import { Sliders, HelpCircle, BarChart2 } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const RankingEngine: React.FC = () => {
  const [weights, setWeights] = useState<RankingWeights>({
    approvalProbability: 40,
    emiAffordability: 25,
    trustScore: 20,
    tat: 15
  });

  const total = (Object.values(weights) as number[]).reduce((a, b) => a + b, 0);
  
  const chartData = [
    { name: 'Approval Prob.', value: weights.approvalProbability, color: '#3b82f6' },
    { name: 'Affordability', value: weights.emiAffordability, color: '#10b981' },
    { name: 'Lender Trust', value: weights.trustScore, color: '#8b5cf6' },
    { name: 'Speed (TAT)', value: weights.tat, color: '#f59e0b' },
  ];

  const handleSliderChange = (key: keyof RankingWeights, value: number) => {
    // Simple logic: update value, let user balance others manually for prototype
    // In production, you might auto-balance or warn
    setWeights({ ...weights, [key]: value });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-xl font-bold text-gray-900">Offer Ranking Logic</h3>
          <p className="text-sm text-gray-500">Determine how lenders are sorted for the end user.</p>
        </div>
        <div className={`px-4 py-2 rounded-lg font-bold text-sm ${total === 100 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          Total Weight: {total}%
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 bg-white p-8 rounded-xl shadow-sm border border-gray-200">
          <h4 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <Sliders size={20} className="text-gray-500" /> 
            Parameter Weights
          </h4>

          <div className="space-y-8">
            <div className="relative">
              <div className="flex justify-between mb-2">
                <label className="font-medium text-gray-700 flex items-center gap-1">
                  Approval Probability <HelpCircle size={14} className="text-gray-400" />
                </label>
                <span className="font-bold text-blue-600">{weights.approvalProbability}%</span>
              </div>
              <input 
                type="range" 
                min="0" max="100" 
                value={weights.approvalProbability}
                onChange={(e) => handleSliderChange('approvalProbability', Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <p className="text-xs text-gray-500 mt-1">Priority given to lenders most likely to say "Yes".</p>
            </div>

            <div className="relative">
              <div className="flex justify-between mb-2">
                <label className="font-medium text-gray-700">EMI Affordability</label>
                <span className="font-bold text-green-600">{weights.emiAffordability}%</span>
              </div>
              <input 
                type="range" 
                min="0" max="100" 
                value={weights.emiAffordability}
                onChange={(e) => handleSliderChange('emiAffordability', Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-600"
              />
              <p className="text-xs text-gray-500 mt-1">Priority to lower interest rates and processing fees.</p>
            </div>

            <div className="relative">
              <div className="flex justify-between mb-2">
                <label className="font-medium text-gray-700">Lender Trust Score</label>
                <span className="font-bold text-purple-600">{weights.trustScore}%</span>
              </div>
              <input 
                type="range" 
                min="0" max="100" 
                value={weights.trustScore}
                onChange={(e) => handleSliderChange('trustScore', Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
              />
              <p className="text-xs text-gray-500 mt-1">Based on historical success and brand value.</p>
            </div>

            <div className="relative">
              <div className="flex justify-between mb-2">
                <label className="font-medium text-gray-700">Speed / TAT</label>
                <span className="font-bold text-orange-500">{weights.tat}%</span>
              </div>
              <input 
                type="range" 
                min="0" max="100" 
                value={weights.tat}
                onChange={(e) => handleSliderChange('tat', Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
              />
              <p className="text-xs text-gray-500 mt-1">Priority to instant disbursement lenders.</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 flex flex-col items-center justify-center">
          <h4 className="text-lg font-semibold mb-4 text-center">Impact Visualization</h4>
          <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 text-center text-sm text-gray-500">
            Current logic heavily favors <span className="font-bold text-gray-700">Approval Probability</span>.
          </div>
        </div>
      </div>
    </div>
  );
};

export default RankingEngine;