import { GoogleGenAI, Type } from "@google/genai";
import { StockRecommendation } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const recommendationSchema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        회사명: {
          type: Type.STRING,
          description: "The full name of the Korean company.",
        },
        종목코드: {
          type: Type.STRING,
          description: "The 6-digit stock ticker symbol for the company.",
        },
        추천이유: {
          type: Type.STRING,
          description: "A concise reason for the recommendation based on why other AIs would also likely recommend it (e.g., strong consensus signals).",
        },
        목표매수가: {
          type: Type.STRING,
          description: "The target entry price range for a day trade. Formatted as a string like '110,000 - 112,000'.",
        },
        목표매도가: {
          type: Type.STRING,
          description: "The target sell price range for a day trade. Formatted as a string like '115,000 - 117,000'.",
        },
        손절가: {
            type: Type.STRING,
            description: "The stop-loss price for the day trade. Formatted as a single price string like '105,000'.",
        },
      },
      required: ["회사명", "종목코드", "추천이유", "목표매수가", "목표매도가", "손절가"],
    },
};


export const fetchStockRecommendations = async (): Promise<StockRecommendation[]> => {
    const prompt = `
        당신은 여러 AI 주식 분석 모델(예: ChatGPT, Claude 등)의 추천 경향을 종합 분석하는 메타 AI 분석가입니다.
        오늘 날짜 한국 주식 시장(KOSPI, KOSDAQ)에서, 다수의 AI 모델들이 공통적으로 단타 추천할 가능성이 가장 높은 주식 4개를 선정해 주세요.
        선정 기준은 AI들이 주로 사용하는 기술적 지표(거래량 급증, 골든 크로스, RSI 과매도 탈출 등)에 대한 'AI 컨센서스'가 형성될 만한 종목이어야 합니다.
        각 종목에 대해 다음 항목을 포함하여 구체적인 추천 이유를 제시해야 합니다:
        1. 추천 이유 (어떤 지표 때문에 다른 AI들도 추천할 가능성이 높은지)
        2. 목표 매수 가격 범위
        3. 목표 매도 가격 범위
        4. 손절가
        결과는 반드시 JSON 형식으로만 제공하며, 다른 설명은 포함하지 마세요.
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: recommendationSchema,
            },
        });
        
        const jsonText = response.text.trim();
        const data = JSON.parse(jsonText);

        if (Array.isArray(data)) {
            return data as StockRecommendation[];
        }
        
        // Handle cases where the response might be an object with a key
        const key = Object.keys(data)[0];
        if (Array.isArray(data[key])) {
          return data[key] as StockRecommendation[];
        }

        console.error("Parsed data is not an array:", data);
        return [];

    } catch (error) {
        console.error("Error fetching stock recommendations from Gemini API:", error);
        throw new Error("Failed to fetch stock recommendations.");
    }
};