import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface ChartProps {
    data: { month: string; profit: number }[];
}

const CustomTooltipContent: React.FC<any> = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        const data = payload[0].payload;
        return (
            <div className="bg-dark-card border border-dark-border p-2 rounded shadow-lg text-sm">
                <p className="text-dark-text-secondary">{data.month}</p>
                <p className={`font-bold ${data.profit >= 0 ? 'text-brand-green' : 'text-brand-red'}`}>
                    수익률: {data.profit.toFixed(2)}%
                </p>
            </div>
        );
    }
    return null;
};

const MonthlyAnalysisChart: React.FC<ChartProps> = ({ data }) => {
    if (!data || data.length === 0) {
        return <div className="flex items-center justify-center h-full text-dark-text-secondary">히스토리 데이터가 없습니다.</div>
    }

    return (
        <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#4a5568" />
                <XAxis 
                    dataKey="month" 
                    tickFormatter={(tick) => tick.substring(5)} // MM-DD
                    stroke="#a0aec0"
                    tick={{ fontSize: 12 }}
                />
                <YAxis
                    stroke="#a0aec0" 
                    tickFormatter={(value) => `${value}%`}
                    tick={{ fontSize: 12 }}
                />
                <Tooltip content={<CustomTooltipContent />} cursor={{ fill: 'rgba(128, 128, 128, 0.1)' }} />
                <Bar dataKey="profit" name="월별 수익률">
                    {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.profit >= 0 ? '#28a745' : '#dc3545'} />
                    ))}
                </Bar>
            </BarChart>
        </ResponsiveContainer>
    );
};

export default MonthlyAnalysisChart;
