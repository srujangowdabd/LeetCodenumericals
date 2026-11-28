
var maxProfit = function(prices) {
    let minPrice = Infinity;
    let maxProfit = 0;

    for (let i = 0; i < prices.length; i++) {

        // Update minimum buying price
        if (prices[i] < minPrice) {
            minPrice = prices[i];
        }

        // Calculate profit if sold today
        let profit = prices[i] - minPrice;

        // Update maximum profit
        if (profit > maxProfit) {
            maxProfit = profit;
        }
    }

    return maxProfit;
};
