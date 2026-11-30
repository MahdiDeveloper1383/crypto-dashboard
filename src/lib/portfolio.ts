import { IUser, PortfolioSnapshot } from "@/Interfaces/users/users";

export function calculatePortfolioValue(
  user: IUser,
  prices: Record<string, number>,
) {
  const cryptoValue = (user.balances ?? []).reduce((total, coin) => {
    const price = prices[coin.coinId];

    if (typeof price !== "number" || !Number.isFinite(price)) {
      throw new Error(`Missing price for ${coin.coinId}`);
    }

    return total + coin.amount * price;
  }, 0);

  return user.usdBalance + cryptoValue;
}

export function createPortfolioSnapshot(
  user: IUser,
  prices: Record<string, number>,
): PortfolioSnapshot {
  return {
    date: new Date().toISOString(),
    totalValue: Number(calculatePortfolioValue(user, prices).toFixed(2)),
  };
}