import React, { useState, useCallback } from 'react';
import { StockRecommendation } from './types';
import { fetchStockRecommendations } from './services/geminiService';
import Dashboard from './components/Dashboard';
import LoadingSpinner from './components/LoadingSpinner';
import Disclaimer from './components/Disclaimer';
import CurrentDateTime from './components/CurrentDateTime';
import BottomNav from './components/BottomNav';
import History from './components/History';

type View = 'today' | 'history';

const App: React.FC = () => {
    const [recommendations, setRecommendations] = useState<StockRecommendation[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [view, setView] = useState<View>('today');

    const handleFetchRecommendations = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        setRecommendations([]);
        try {
            const result = await fetchStockRecommendations();
            if (result && result.length > 0) {
                setRecommendations(result);
            } else {
                 setError("AI로부터 유효한 추천 종목을 받지 못했습니다. 다시 시도해 주세요.");
            }
        } catch (err) {
            console.error(err);
            setError("분석 중 오류가 발생했습니다. API 키를 확인하거나 잠시 후 다시 시도해 주세요.");
        } finally {
            setIsLoading(false);
        }
    }, []);


    const renderContent = () => {
        if (view === 'history') {
            return <History />;
        }

        // 'today' view
        if (isLoading) {
            return (
                <div className="flex flex-col justify-center items-center h-full">
                    <LoadingSpinner />
                    <p className="mt-4 text-lg text-dark-text-secondary">AI 컨센서스 종목을 분석 중입니다...</p>
                    <p className="text-sm text-dark-text-secondary">잠시만 기다려 주세요.</p>
                </div>
            );
        }

        return (
            <>
                <Dashboard
                    recommendations={recommendations}
                    onFetchRecommendations={handleFetchRecommendations}
                    error={error}
                />
                {recommendations.length > 0 && <Disclaimer />}
            </>
        );
    };

    return (
        <div className="min-h-screen bg-dark-bg text-dark-text font-sans flex flex-col h-screen">
            <header className="bg-dark-card border-b border-dark-border p-4 shadow-md flex-shrink-0">
                <div className="container mx-auto flex justify-between items-center">
                    <div>
                        <h1 className="text-xl sm:text-2xl font-bold text-white">
                            <span className="text-brand-blue">AI</span> 주식 단타 분석기
                        </h1>
                        <p className="text-xs sm:text-sm text-dark-text-secondary">KOSPI/KOSDAQ</p>
                    </div>
                    <CurrentDateTime />
                </div>
            </header>
            <main className="container mx-auto p-4 flex-grow overflow-y-auto pb-20">
                {renderContent()}
            </main>
            <BottomNav activeView={view} setView={setView} />
        </div>
    );
};

export default App;