import React from 'react';
import { StockRecommendation } from '../types';
import StockCard from './StockCard';
import { calculateProfitPercentage } from '../utils/calculations';

interface DashboardProps {
    recommendations: StockRecommendation[];
    onFetchRecommendations: () => void;
    error: string | null;
}

const Dashboard: React.FC<DashboardProps> = ({ recommendations, onFetchRecommendations, error }) => {
    
    if (recommendations.length === 0) {
        return (
             <div className="text-center p-8 bg-dark-card rounded-lg shadow-xl flex flex-col items-center justify-center h-full">
                <h2 className="text-2xl font-bold mb-4 text-white">AI 컨센서스 종목 추천</h2>
                <p className="text-dark-text-secondary mb-6 max-w-2xl mx-auto">
                    다른 AI 모델들도 공통적으로 추천할 확률이 높은 종목을 분석합니다.
                    아래 버튼을 클릭하여 오늘의 추천 종목을 확인하세요.
                </p>
                <button
                    onClick={onFetchRecommendations}
                    className="bg-brand-blue hover:bg-blue-600 text-white font-bold py-3 px-8 rounded-lg transition duration-300 transform hover:scale-105 shadow-lg"
                    aria-label="오늘의 추천 종목 분석 시작"
                >
                    오늘의 추천 종목 분석 시작
                </button>
                 {error && <p className="text-brand-red mt-4">{error}</p>}
            </div>
        );
    }
    
    const sortedRecommendations = [...recommendations].sort((a, b) => {
        const profitA = calculateProfitPercentage(a.목표매수가, a.목표매도가) ?? -Infinity;
        const profitB = calculateProfitPercentage(b.목표매수가, b.목표매도가) ?? -Infinity;
        return profitB - profitA;
    });

    return (
        <div className="flex flex-col gap-4">
            <div className="flex-shrink-0 flex justify-between items-center px-2">
                <h3 className="text-xl font-semibold">오늘의 AI 컨센서스 Pick</h3>
                <button 
                    onClick={onFetchRecommendations}
                    className="text-sm text-brand-blue hover:underline"
                    aria-label="추천 종목 새로 분석"
                >
                    새로 분석
                </button>
             </div>
            <div className="space-y-4">
                {sortedRecommendations.map((stock) => (
                    <StockCard
                        key={stock.종목코드}
                        stock={stock}
                    />
                ))}
            </div>
        </div>
    );
};

export default Dashboard;