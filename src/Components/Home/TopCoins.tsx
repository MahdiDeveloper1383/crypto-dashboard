"use client";
import { UseChart } from "@/react-query/UseCharts";
import { convertToMarketPoint } from "@/utils/CovertChart";
import { UseMarket } from "@/react-query/UseMarket";
import React from "react";
import Chart from "../Chart/Chart";


export default function TopCoins() {
  const { data: coins, error, isLoading } = UseMarket('usd');
  const chart_coins = ["bitcoin", "ethereum", "solana"];

  const { data: charts } = UseChart(chart_coins);
  const TopGainers = coins
    ?.sort(
      (a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h
    )
    .slice(0, 28);
  const TopLosers = coins
    ?.sort(
      (a, b) => a.price_change_percentage_24h - b.price_change_percentage_24h
    )
    .slice(0, 28);

  return (
   
<div className="w-full min-w-0 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6 mt-6 sm:mt-10 p-3 sm:p-5 lg:p-8">

  {error && (
    <h1 className="col-span-full text-xl sm:text-3xl lg:text-4xl text-red-500 text-center">
      Error fetching users.
    </h1>
  )}

  {isLoading && (
    <h1 className="col-span-full text-xl sm:text-3xl lg:text-4xl text-yellow-400 text-center">
      Is Loading...
    </h1>
  )}

  {!error && !isLoading && (
    <>

      {/* Top Gainers */}
      <div className="min-w-0 bg-white dark:bg-gray-800 rounded-2xl p-4 sm:p-5 shadow-lg hover:shadow-xl transition">

        <h3 className="text-base sm:text-lg font-semibold mb-4 text-green-600 dark:text-gray-100">
          Top Gainers (24h)
        </h3>

        <ul className="space-y-3">
          {TopGainers?.map((coin) => (
            <li key={coin.id} className="flex justify-between items-center gap-2">

              <span className="text-sm sm:text-base text-gray-600 dark:text-gray-300 truncate">
                {coin.name} ({coin.symbol})
              </span>

              <span className="text-sm sm:text-base text-green-600 font-bold whitespace-nowrap">
                %{coin.price_change_percentage_24h?.toFixed(2) ?? "0.00"}
              </span>

            </li>
          ))}
        </ul>

      </div>

      {/* Top Losers */}
      <div className="min-w-0 bg-white dark:bg-gray-800 rounded-2xl p-4 sm:p-5 shadow-lg hover:shadow-xl transition">

        <h3 className="text-base sm:text-lg font-semibold mb-4 text-red-600 dark:text-gray-100">
          Top Losers (24h)
        </h3>

        <ul className="space-y-3">
          {TopLosers?.map((coin) => (
            <li key={coin.id} className="flex justify-between items-center gap-2">

              <span className="text-sm sm:text-base text-gray-600 dark:text-gray-300 truncate">
                {coin.name} ({coin.symbol})
              </span>

              <span className="text-sm sm:text-base text-red-600 font-bold whitespace-nowrap">
                %{coin.price_change_percentage_24h?.toFixed(2) ?? "0.00"}
              </span>

            </li>
          ))}
        </ul>

      </div>

      {/* Global Market Cap */}
      <div className="min-w-0 bg-white dark:bg-gray-800 rounded-2xl p-4 sm:p-5 shadow-lg hover:shadow-xl transition flex flex-col md:col-span-2 xl:col-span-1">

        <h3 className="text-base sm:text-lg font-semibold mb-4 text-gray-500 dark:text-gray-100">
          Global Market Cap
        </h3>

        <div className="flex-1 flex flex-col gap-6 min-w-0">

          {charts?.coins.map((chart, index) => (
            <div className="w-full min-w-0" key={index}>

              <h4 className="text-base sm:text-lg font-semibold text-gray-600 dark:text-gray-100 mb-2 text-center">
                {chart_coins[index].toUpperCase()}
              </h4>

              <div className="w-full min-w-0 overflow-hidden">
                <Chart
                  data={convertToMarketPoint(chart)}
                  showMarketCap
                  height={250}
                />
              </div>

            </div>
          ))}

        </div>

      </div>

    </>
  )}

</div>

  );
}
