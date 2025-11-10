import React from 'react';
import { StockRecommendation } from '../types';
import { calculateProfitPercentage } from '../utils/calculations';

interface StockCardProps {
    stock: StockRecommendation;
}

const PriceTag: React.FC<{ label: string; value: string; color: 'green' | 'red' | 'orange' }> = ({ label, value, color }) => {
    const colorClasses = {
        green: 'text-brand-green',
        red: 'text-brand-red',
        orange: 'text-yellow-400'
    };
    return (
        <div className="flex-1 text-center px-2 py-1 rounded">
            <p className="text-xs text-dark-text-secondary">{label}</p>
            <p className={`font-semibold text-sm ${colorClasses[color]}`}>{value}</p>
        </div>
    );
};


const StockCard: React.FC<StockCardProps> = ({ stock }) => {
    const cardClasses = `
        bg-dark-card rounded-lg p-4 shadow-md border border-dark-border
    `;

    const profit = calculateProfitPercentage(stock.목표매수가, stock.목표매도가);
    const profitPercentage = profit !== null ? `+${profit.toFixed(2)}%` : null;

    return (
        <div className={cardClasses}>
            <div className="flex justify-between items-start mb-3">
                <div>
                    <h4 className="font-bold text-lg text-white">{stock.회사명}</h4>
                    <p className="text-sm text-dark-text-secondary">{stock.종목코드}</p>
                </div>
                 <div className="flex flex-col items-end gap-1">
                     <div className="flex items-center gap-2">
                        <span className="text-xs text-dark-text-secondary">하루동안의 단타 목표</span>
                        <div className="flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-blue-900/50 text-brand-blue border border-brand-blue/50">
                            <span>AI Consensus</span>
                        </div>
                    </div>
                    {profitPercentage && (
                        <p className="font-bold text-lg text-brand-green">{profitPercentage}</p>
                    )}
                 </div>
            </div>

            <p className="text-sm text-dark-text-secondary mb-4 leading-relaxed">{stock.추천이유}</p>

            <div className="flex justify-around items-center bg-gray-800/50 rounded-md p-2 gap-1">
                <PriceTag label="목표 매수가" value={stock.목표매수가} color="green" />
                <PriceTag label="목표 매도가" value={stock.목표매도가} color="red" />
                <PriceTag label="손절가" value={stock.손절가} color="orange" />
            </div>
        </div>
    );
};

export default StockCard;