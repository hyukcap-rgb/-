import React, { useState, useEffect } from 'react';

const CurrentDateTime: React.FC = () => {
    const [date, setDate] = useState(new Date());

    useEffect(() => {
        const timerId = setInterval(() => setDate(new Date()), 1000);
        return () => clearInterval(timerId);
    }, []);

    const formatDate = (d: Date): string => {
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        const days = ['일', '월', '화', '수', '목', '금', '토'];
        const dayOfWeek = days[d.getDay()];
        return `${year}년 ${month}월 ${day}일 (${dayOfWeek})`;
    };

    const formatTime = (d: Date): string => {
        return d.toLocaleTimeString('ko-KR', { hour12: false });
    };

    return (
        <div className="text-right">
            <p className="text-sm text-white font-semibold">{formatDate(date)}</p>
            <p className="text-xs text-dark-text-secondary">{formatTime(date)}</p>
        </div>
    );
};

export default CurrentDateTime;
