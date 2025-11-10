import { HistoryEntry, StockResult, TradeResult, StockRecommendation } from '../types';

const MOCK_STOCKS: Omit<StockRecommendation, '추천이유' | '목표매수가' | '목표매도가' | '손절가'>[] = [
    { 회사명: '삼성전자', 종목코드: '005930' },
    { 회사명: 'SK하이닉스', 종목코드: '000660' },
    { 회사명: 'LG에너지솔루션', 종목코드: '373220' },
    { 회사명: '현대차', 종목코드: '005380' },
    { 회사명: 'NAVER', 종목코드: '035420' },
    { 회사명: '카카오', 종목코드: '035720' },
    { 회사명: 'POSCO홀딩스', 종목코드: '005490' },
    { 회사명: '셀트리온', 종목코드: '068270' },
];

const MOCK_REASONS = [
    '거래량 급증 및 단기 이평선 정배열',
    'RSI 지표 과매도 구간 진입 후 반등',
    '기관/외국인 순매수 지속',
    '주요 저항선 돌파 시도',
];

const generateRandomPrice = (base: number) => {
    return Math.floor((base * (1 + (Math.random() - 0.5) * 0.1)) / 100) * 100;
}

const createMockResult = (): StockResult => {
    const stock = MOCK_STOCKS[Math.floor(Math.random() * MOCK_STOCKS.length)];
    const basePrice = generateRandomPrice(50000 + Math.random() * 200000);
    
    const buyPriceLower = basePrice;
    const buyPriceUpper = Math.floor(buyPriceLower * 1.01);

    const profitTarget = 1.02 + Math.random() * 0.03; // 2% ~ 5% profit
    const sellPriceLower = Math.floor(buyPriceUpper * profitTarget);
    const sellPriceUpper = Math.floor(sellPriceLower * 1.01);
    
    const stopLossTarget = 0.98; // 2% loss
    const stopLossPrice = Math.floor(buyPriceLower * stopLossTarget);

    const resultRoll = Math.random();
    let 결과: TradeResult;
    let 실현수익률: number;
    let 종가: number;

    const 시작가 = Math.floor(buyPriceLower * (1 + (Math.random() - 0.5) * 0.01));

    if (resultRoll < 0.6) { // 60% success
        결과 = '성공';
        실현수익률 = (profitTarget - 1) * 100 + (Math.random() * 0.5); // 2% ~ 5.5%
        종가 = Math.floor(sellPriceLower * (1 + Math.random() * 0.01));
    } else if (resultRoll < 0.9) { // 30% failure
        결과 = '실패';
        실현수익률 = (stopLossTarget - 1) * 100 - (Math.random() * 0.5); // -2% ~ -2.5%
        종가 = Math.floor(stopLossPrice * (1 - Math.random() * 0.01));
    } else { // 10% not reached
        결과 = '미체결';
        실현수익률 = 0;
        종가 = Math.floor(buyPriceLower * (0.99 + Math.random() * 0.02)); // around buy price
    }

    return {
        ...stock,
        추천이유: MOCK_REASONS[Math.floor(Math.random() * MOCK_REASONS.length)],
        목표매수가: `${buyPriceLower.toLocaleString()} - ${buyPriceUpper.toLocaleString()}`,
        목표매도가: `${sellPriceLower.toLocaleString()} - ${sellPriceUpper.toLocaleString()}`,
        손절가: stopLossPrice.toLocaleString(),
        결과,
        실현수익률,
        시작가,
        종가
    };
}


export const fetchHistoryData = (): Promise<HistoryEntry[]> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const history: HistoryEntry[] = [];
            const today = new Date();
            
            for (let i = 1; i <= 30; i++) {
                const date = new Date();
                date.setDate(today.getDate() - i);
                if (date.getDay() === 0 || date.getDay() === 6) continue; // Skip weekends

                const results: StockResult[] = [];
                const usedCodes = new Set<string>();

                for (let j = 0; j < 4; j++) {
                    let newResult;
                    do {
                        newResult = createMockResult();
                    } while (usedCodes.has(newResult.종목코드));
                    usedCodes.add(newResult.종목코드);
                    results.push(newResult);
                }
                
                history.push({
                    date: date.toISOString().split('T')[0], // YYYY-MM-DD
                    results,
                });
            }
            resolve(history);
        }, 1000);
    });
};