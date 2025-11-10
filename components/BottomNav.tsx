import React from 'react';

const TodayIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.196-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.783-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
    </svg>
);

const HistoryIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);


interface BottomNavProps {
    activeView: 'today' | 'history';
    setView: (view: 'today' | 'history') => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeView, setView }) => {
    const navItemClasses = "flex flex-col items-center justify-center w-full pt-2 pb-1 transition-colors duration-200";
    const activeClasses = "text-brand-blue";
    const inactiveClasses = "text-dark-text-secondary hover:text-white";

    return (
        <footer className="fixed bottom-0 left-0 right-0 bg-dark-card border-t border-dark-border shadow-lg z-50">
            <nav className="container mx-auto flex justify-around max-w-md">
                <button
                    onClick={() => setView('today')}
                    className={`${navItemClasses} ${activeView === 'today' ? activeClasses : inactiveClasses}`}
                    aria-pressed={activeView === 'today'}
                >
                    <TodayIcon />
                    <span className="text-xs font-medium">오늘의 추천</span>
                </button>
                <button
                    onClick={() => setView('history')}
                    className={`${navItemClasses} ${activeView === 'history' ? activeClasses : inactiveClasses}`}
                     aria-pressed={activeView === 'history'}
                >
                    <HistoryIcon />
                    <span className="text-xs font-medium">투자 히스토리</span>
                </button>
            </nav>
        </footer>
    );
};

export default BottomNav;
