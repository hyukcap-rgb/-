import React from 'react';
import { StockRecommendation, ChartData } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, ReferenceLine } from 'recharts';


interface MainChartProps {
    stock: StockRecommendation;
}

const CustomTooltip: React.FC<any> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-dark-card border border-dark-border p-2 rounded shadow-lg">
        <p className="label text-sm text-dark-text-secondary">{`시간 : ${label}`}</p>
        <p className="intro text-white">{`가격 : ${payload[0].value.toLocaleString()}원`}</p>
      </div>
    );
  }
  return null;
};


const MainChart: React.FC<MainChartProps> = ({ stock }) => {
    const { 회사명, 종목코드, chartData, 목표매수가, 목표매도가, 손절가 } = stock;
    if (!chartData) return null;

    const parsePrice = (priceString: string): number | null => {
        if (!priceString) return null;
        try {
            const cleanedString = priceString.replace(/,/g, '').trim();
            const parts = cleanedString.split('-').map(p => parseInt(p.trim(), 10));
            const average = parts.reduce((a, b) => a + b, 0) / parts.length;
            return isNaN(average) ? null : average;
        } catch (e) {
            console.error("Failed to parse price:", priceString, e);
            return null;
        }
    };

    const buyPrice = parsePrice(목표매수가);
    const sellPrice = parsePrice(목표매도가);
    const stopLossPrice = parsePrice(손절가);

    const minPrice = Math.min(...chartData.map(d => d.price));
    const maxPrice = Math.max(...chartData.map(d => d.price));
    const domainPadding = (maxPrice - minPrice) * 0.1;
    const yDomain: [number, number] = [Math.floor(minPrice - domainPadding), Math.ceil(maxPrice + domainPadding)];

    return (
        <div className="h-96 w-full">
            <div className="mb-4">
                <h2 className="text-2xl font-bold text-white">{회사명} ({종목코드})</h2>
                <p className="text-dark-text-secondary">AI 시뮬레이션 분봉 차트 (가상 데이터)</p>
            </div>
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 25 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#4a5568" />
                    <XAxis 
                        dataKey="time" 
                        stroke="#a0aec0"
                        tick={{ fontSize: 12 }}
                        label={{ value: '시간', position: 'insideBottom', offset: -15, fill: '#a0aec0' }}
                    />
                    <YAxis 
                        stroke="#a0aec0" 
                        domain={yDomain} 
                        tickFormatter={(value) => value.toLocaleString()}
                        tick={{ fontSize: 12 }}
                        label={{ value: '가격 (원)', angle: -90, position: 'insideLeft', fill: '#a0aec0', dx: -10 }}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend verticalAlign="top" height={36}/>
                    <Line type="monotone" dataKey="price" name="주가" stroke="#007bff" strokeWidth={2} dot={false} />
                    
                    {buyPrice && <ReferenceLine y={buyPrice} label={{ value: '매수가', position: 'right', fill: '#28a745' }} stroke="#28a745" strokeDasharray="3 3" />}
                    {sellPrice && <ReferenceLine y={sellPrice} label={{ value: '매도가', position: 'right', fill: '#dc3545' }} stroke="#dc3545" strokeDasharray="3 3" />}
                    {stopLossPrice && <ReferenceLine y={stopLossPrice} label={{ value: '손절가', position: 'right', fill: '#facc15' }} stroke="#facc15" strokeDasharray="3 3" />}
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};

export default MainChart;