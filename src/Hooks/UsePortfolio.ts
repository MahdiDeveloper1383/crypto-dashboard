
interface PortfolioBalance {
  coinId: string;
  symbol: string;
  amount: number;
  investedUsd: number;
}

interface UsePortfolioProps {
  balances: PortfolioBalance[];
  prices: Record<string, number>;
}

export function usePortfolio({
  balances,
  prices,
}: UsePortfolioProps) {
  // Calculate current value of each asset
  const assets = balances.map((coin) => {
    const currentPrice = prices[coin.coinId] ?? 0;

    const currentValue = coin.amount * currentPrice;

    const profitLoss = currentValue - coin.investedUsd;

    const profitLossPercentage =
      coin.investedUsd > 0
        ? (profitLoss / coin.investedUsd) * 100
        : 0;

    return {
      ...coin,
      currentPrice,
      currentValue,
      profitLoss,
      profitLossPercentage,
    };
  });

  // Total current value
  const totalPortfolioValue = assets.reduce(
    (total, coin) => total + coin.currentValue,
    0
  );

  // Total invested amount
  const totalInvested = assets.reduce(
    (total, coin) => total + coin.investedUsd,
    0
  );

  // Total profit / loss
  const totalProfitLoss =
    totalPortfolioValue - totalInvested;

  const totalProfitLossPercentage =
    totalInvested > 0
      ? (totalProfitLoss / totalInvested) * 100
      : 0;

  return {
    assets,
    totalPortfolioValue,
    totalInvested,
    totalProfitLoss,
    totalProfitLossPercentage,
  };
}
