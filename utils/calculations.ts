/**
 * Parses a price string (e.g., "110,000 - 112,000" or "105,000") and returns a single number.
 * For ranges, it returns the average.
 * @param priceString The price string to parse.
 * @returns The numerical value of the price.
 */
const parsePrice = (priceString: string): number => {
    const cleanedString = priceString.replace(/,/g, '');
    const parts = cleanedString.split('-').map(p => parseInt(p.trim(), 10));
    if (parts.length > 1) {
        return (parts[0] + parts[1]) / 2;
    }
    return parts[0];
};

/**
 * Calculates the profit percentage between a buy and sell price.
 * @param buyPriceStr The string representation of the buy price or range.
 * @param sellPriceStr The string representation of the sell price or range.
 * @returns The calculated profit percentage, or null if inputs are invalid.
 */
export const calculateProfitPercentage = (buyPriceStr: string, sellPriceStr: string): number | null => {
    try {
        const buyPrice = parsePrice(buyPriceStr);
        const sellPrice = parsePrice(sellPriceStr);

        if (isNaN(buyPrice) || isNaN(sellPrice) || buyPrice === 0) {
            return null;
        }

        const profit = ((sellPrice - buyPrice) / buyPrice) * 100;
        return profit;
    } catch (e) {
        console.error("Could not calculate profit", e);
        return null;
    }
};
