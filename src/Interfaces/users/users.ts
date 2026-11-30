
export interface PortfolioSnapshot {
    date: string;
    totalValue: number;
}
export interface Transaction {
  id: string;
  coinId: string;
  symbol: string;
  type: "buy" | "sell";
  amount: number;
  price: number;
  total: number;
  date: string;
  status: "completed" | "failed";
}
export interface IUser {
    id: string;
    firstname: string;
    lastname: string;
    username: string;
    email: string;
    password: string;
    role: "user" | "admin";
    createdAt: string;
    walletAddress: string;
    usdBalance: number;

    balances: {
        coinId: string;
        symbol: string;
        amount: number;
        investedUsd: number;
    }[];

    watchlist: string[];

    portfolioHistory: PortfolioSnapshot[];
    transactions:Transaction[]
}
