import React, { useState, useEffect, useMemo } from 'react';
import { HistoryEntry, StockResult, TradeResult } from '../types';
import { fetchHistoryData } from '../services/historyService';
import LoadingSpinner from './LoadingSpinner';
import MonthlyAnalysisChart from './MonthlyAnalysisChart';

const ResultBadge: React.FC<{ result: TradeResult }> = ({ result }) => {
    const baseClasses = 'text-xs font-bold px-2 py-1 rounded-full';
    const styles = {
        '성공': 'bg-blue-800 text-blue-300',
        '실패': 'bg-red-800 text-red-300',
        '미체결': 'bg-gray-700 text-gray-300',
    };
    return <span className={`${baseClasses} ${styles[result]}`}>{result}</span>;
}

const ProfitLabel: React.FC<{ profit: number }> = ({ profit }) => {
    const isProfit = profit > 0;
    const isLoss = profit < 0;
    const color = isProfit ? 'text-brand-green' : isLoss ? 'text-brand-red' : 'text-dark-text-secondary';
    const sign = isProfit ? '+' : '';
    return <p className={`text-sm font-semibold ${color}`}>{sign}{profit.toFixed(2)}%</p>
}

const HistoryCard: React.FC<{ item: StockResult }> = ({ item }) => (
    <div className="bg-dark-card p-3 rounded-lg border border-dark-border">
        <div className="flex justify-between items-center mb-2">
            <div>
                <h4 className="font-bold text-white">{item.회사명}</h4>
                <p className="text-xs text-dark-text-secondary">{item.종목코드}</p>
            </div>
            <div className="text-right">
                <ResultBadge result={item.결과} />
                <ProfitLabel profit={item.실현수익률} />
            </div>
        </div>
        <div className="text-xs text-dark-text-secondary space-y-1 mb-2">
            <p>목표가: {item.목표매수가} ~ {item.목표매도가}</p>
            <p>손절가: {item.손절가}</p>
        </div>
        <div className="flex justify-between text-xs mt-2 pt-2 border-t border-dark-border/50">
            <p className="text-dark-text-secondary">시작가: <span className="font-mono text-dark-text">{item.시작가.toLocaleString()}원</span></p>
            <p className="text-dark-text-secondary">종가: <span className="font-mono text-dark-text">{item.종가.toLocaleString()}원</span></p>
        </div>
    </div>
);


const History: React.FC = () => {
    const [history, setHistory] = useState<HistoryEntry[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadHistory = async () => {
            try {
                const data = await fetchHistoryData();
                setHistory(data);
            } catch (err) {
                setError('히스토리 데이터를 불러오는 데 실패했습니다.');
            } finally {
                setIsLoading(false);
            }
        };
        loadHistory();
    }, []);

    const monthlyData = useMemo(() => {
        const data: { [key: string]: number } = {};
        history.forEach(entry => {
            const month = entry.date.substring(0, 7); // YYYY-MM
            if (!data[month]) {
                data[month] = 0;
            }
            entry.results.forEach(result => {
                data[month] += result.실현수익률;
            });
        });
        return Object.entries(data)
            .map(([month, profit]) => ({ month, profit: parseFloat(profit.toFixed(2)) }))
            .sort((a, b) => a.month.localeCompare(b.month));
    }, [history]);
    
    if (isLoading) {
        return <div className="flex justify-center items-center h-full"><LoadingSpinner /></div>;
    }

    if (error) {
        return <div className="text-center text-brand-red">{error}</div>;
    }

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-xl font-bold mb-4 text-white">월별 분석기</h2>
                <div className="bg-dark-card p-4 rounded-lg shadow-lg h-64">
                    <MonthlyAnalysisChart data={monthlyData} />
                </div>
            </div>
            <div>
                <h2 className="text-xl font-bold mb-4 text-white">투자 히스토리</h2>
                <div className="space-y-4">
                    {history.map(entry => (
                        <details key={entry.date} className="bg-dark-card rounded-lg overflow-hidden" open>
                           <summary className="font-semibold p-4 cursor-pointer hover:bg-gray-800/50">
                               {new Date(entry.date).toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' })}
                           </summary>
                           <div className="p-4 border-t border-dark-border space-y-3">
                               {entry.results.map(result => (
                                   <HistoryCard key={result.종목코드} item={result} />
                               ))}
                           </div>
                        </details>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default History;