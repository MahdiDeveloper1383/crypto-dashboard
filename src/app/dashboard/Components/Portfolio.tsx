import PortfolioChart from "@/Components/Chart/PortfolioChart";
import { usePortfolio } from "@/Hooks/UsePortfolio";
import { useUser } from "@/Hooks/UseUser";
import { UseMarket } from "@/react-query/UseMarket";
import React from "react";

export default function Portfolio() {
  const { user } = useUser();
  const { data: market } = UseMarket("usd");

  const prices = Object.fromEntries(
    (market ?? []).map((coin) => [coin.id, coin.current_price]),
  );
  const userAssets = user?.balances
    .map((balance) => {
      const marketCoin = market?.find((coin) => coin.id === balance.coinId);

      return marketCoin ? { ...marketCoin, amount: balance.amount } : null;
    })
    .filter((coin) => coin !== null);
  const {
    totalPortfolioValue,
    totalInvested,
    totalProfitLoss,
    totalProfitLossPercentage,
  } = usePortfolio({
    balances: user?.balances ?? [],
    prices,
  });

  return (
    <div className="w-full min-h-screen rounded-2xl bg-white shadow-sm border border-gray-100">
      {/* Header */}
      <div className="p-5 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Portfolio
            </h3>
            <p className="text-sm text-gray-500 mt-1">
              Track your crypto investments
            </p>
          </div>

          <span className="w-fit rounded-full bg-green-50 text-green-600 border border-green-100 px-4 py-2 text-sm font-medium">
            Live Market
          </span>
        </div>

        {/* Total Value */}
        <div className="space-y-2">
          <p className="text-sm font-medium text-gray-500">
            Total Portfolio Value
          </p>

          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            $
            {totalPortfolioValue.toLocaleString("en-US", {
              maximumFractionDigits: 2,
            })}
          </h2>

          <span
            className={`inline-flex items-center text-sm font-medium ${
              totalProfitLoss > 0
                ? "text-green-600"
                : totalProfitLoss < 0
                  ? "text-red-600"
                  : "text-gray-500"
            }`}
          >
            {totalProfitLoss > 0 ? "+" : ""}${totalProfitLoss.toFixed(2)} (
            {totalProfitLossPercentage.toFixed(2)}%)
            <span className="ml-1 text-gray-400 font-normal">
              Unrealized P/L
            </span>
          </span>
        </div>
      </div>

      <hr className="border-gray-100" />

      {/* Portfolio Statistics */}
      <div className="grid grid-cols-2 gap-4 p-5 sm:p-8">
        <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
          <p className="text-sm text-gray-500 mb-2">Invested</p>
          <h4 className="text-xl font-bold text-gray-900">
            ${totalInvested.toFixed(2)}
          </h4>
        </div>

        <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
          <p className="text-sm text-gray-500 mb-2">Available USD</p>
          <h4 className="text-xl font-bold text-gray-900">
            ${(user?.usdBalance ?? 0).toFixed(2)}
          </h4>
        </div>
      </div>

      <hr className="border-gray-100" />

      {/* Portfolio Chart */}
      <section className="p-5 sm:p-8 space-y-5">
        <div>
          <h4 className="text-xl font-bold text-gray-900">
            Portfolio Performance
          </h4>
          <p className="text-sm text-gray-500 mt-1">
            Track the value of your crypto holdings over time
          </p>
        </div>

        <div className="w-full min-h-[280px] sm:min-h-[350px]">
          <PortfolioChart history={user?.portfolioHistory ?? []} />
        </div>
      </section>

      <hr className="border-gray-100" />

      {/* Assets */}
      <section className="p-5 sm:p-8 space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-xl font-bold text-gray-900">Your Assets</h4>
            <p className="text-sm text-gray-500 mt-1">
              Your current crypto holdings
            </p>
          </div>

          <span className="rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-600">
            {user?.balances?.length ?? 0} Assets
          </span>
        </div>

        <div className="flex flex-col divide-y divide-gray-100">
          {userAssets?.length ? (
            userAssets.map((coin, index) => (
              <div
                key={coin.id}
                className="flex items-center justify-between py-4 gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 shrink-0 rounded-xl bg-gray-100 flex items-center justify-center text-sm font-semibold text-gray-600">
                    {index + 1}
                  </div>

                  <div className="min-w-0">
                    <h5 className="font-semibold text-gray-900 capitalize">
                      {coin.name}
                    </h5>
                    <p
                      className={`inline-flex items-center text-sm font-medium ${
                        coin.price_change_percentage_24h > 0
                          ? "text-green-600"
                          : coin.price_change_percentage_24h < 0
                            ? "text-red-600"
                            : "text-gray-500"
                      }`}
                    >
                      {coin.market_cap_change_percentage_24h.toLocaleString('en-US',{maximumFractionDigits:2,maximumSignificantDigits:2})}%
                    </p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <p className="font-semibold text-gray-900">
                    {coin.amount.toLocaleString("en-US", {
                      maximumFractionDigits: 8,
                    })}
                  </p>
                  <p className="text-xs text-gray-500">
                    {coin.symbol.toUpperCase()}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <div className="py-10 text-center">
              <p className="text-gray-500 text-sm">
                You don&apos;t have any crypto assets yet.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
