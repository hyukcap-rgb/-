export interface ChartData {
    time: string;
    price: number;
}

export interface StockRecommendation {
    회사명: string;
    종목코드: string;
    추천이유: string;
    목표매수가: string;
    목표매도가: string;
    손절가: string;
    chartData?: ChartData[];
}

export type TradeResult = '성공' | '실패' | '미체결';

export interface StockResult extends StockRecommendation {
    결과: TradeResult;
    실현수익률: number; // in percentage
    시작가: number;
    종가: number;
}

export interface HistoryEntry {
    date: string;
    results: StockResult[];
}