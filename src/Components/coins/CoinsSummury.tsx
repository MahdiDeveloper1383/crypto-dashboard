"use client";
import React, { useEffect, useState } from "react";
import { usePagination } from "@/Hooks/UsePagition";
import { UseMarket } from "@/react-query/UseMarket";
import CoinsSmmryCard from "../Cards/CoinsSmmryCard";
import { getCurrencySymbol } from "@/utils/CurrenySymbol";
import Pagination from "../layout/Pagination";
import { useCoinFilterStore } from "@/zustand/UseCoinFilterStore";

export default function CoinsSummury() {
  const [currency, setCurrency] = useState<string>("usd");
  const { data: Coins, isLoading, error } = UseMarket(currency);
  const {
    filteredCoins,
    setCoins,
    search,
    sortBy,
    sortType,
    setSearch,
    setSortBy,
    setSortType,
  } = useCoinFilterStore();
  const {
    currentItems: currentCoins,
    currentPage,
    totalPages,
    setCurrentPage,
  } = usePagination(filteredCoins, 10);
  const symbol = getCurrencySymbol(currency);
  useEffect(() => {
    if (Coins) setCoins(Coins);
  }, [Coins, setCoins]);
  return (
   <div className="mt-8 sm:mt-14 flex flex-col items-center mx-auto w-full min-w-0 max-w-[1450px] min-h-[500px] sm:min-h-[800px] rounded-2xl shadow-2xl gap-5 sm:gap-8 p-3 sm:p-6">

  {/* Title */}
  <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-700 dark:text-white text-center mb-2 sm:mb-6">
    Summary Coins
  </h3>

  {/* Loading */}
  {isLoading && (
    <h3 className="text-2xl sm:text-4xl text-yellow-400 text-center py-10">
      Is Loading...
    </h3>
  )}

  {/* Error */}
  {error && (
    <h3 className="text-2xl sm:text-4xl text-red-500 text-center py-10">
      Fetching data failed.
    </h3>
  )}

  {!isLoading && !error && (
    <>
      {/* Search and Filters */}
      <div className="w-full min-w-0 flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-4 px-1 sm:px-4">

        <input
          type="text"
          className="border border-gray-400 w-full lg:w-[300px] p-2.5 rounded-2xl bg-white text-gray-800 text-base sm:text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-900 dark:text-white dark:border-gray-700"
          placeholder="Search Coin..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full lg:w-auto">

          <select
            className="w-full p-2.5 border border-gray-800 rounded-xl focus:outline-none dark:bg-gray-900 dark:text-white dark:border-gray-700"
            value={sortType}
            onChange={(e) => setSortType(e.target.value)}
          >
            <option value="">All Coins</option>
            <option value="top_gainers">Top Gainers</option>
            <option value="top_losers">Top Losers</option>
            <option value="high_volume">High Volume</option>
          </select>

          <select
            className="w-full p-2.5 border border-gray-800 rounded-xl focus:outline-none dark:bg-gray-900 dark:text-white dark:border-gray-700"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="market_cap_asc">Market Cap ↑</option>
            <option value="market_cap_desc">Market Cap ↓</option>
            <option value="price_asc">Price ↑</option>
            <option value="price_desc">Price ↓</option>
          </select>

          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="w-full p-2.5 border border-gray-800 rounded-xl focus:outline-none dark:bg-gray-900 dark:text-white dark:border-gray-700"
          >
            <option value="usd">USD</option>
            <option value="eur">EUR</option>
            <option value="gbp">GBP</option>
            <option value="jpy">JPY</option>
          </select>

        </div>
      </div>

      {/* Coins Table */}
      <div className="w-full min-w-0 overflow-x-auto rounded-xl">

        <table className="w-full min-w-[1050px] text-sm text-gray-700 dark:text-gray-200">

          <thead className="bg-gradient-to-r from-blue-600 to-blue-400 text-white">
            <tr>
              <th className="px-4 py-3 text-center whitespace-nowrap">#</th>
              <th className="px-4 py-3 text-left whitespace-nowrap">Coin</th>
              <th className="px-4 py-3 text-left whitespace-nowrap">Price</th>
              <th className="px-4 py-3 text-left whitespace-nowrap">%24h</th>
              <th className="px-4 py-3 text-left whitespace-nowrap">Market Cap</th>
              <th className="px-4 py-3 text-left whitespace-nowrap">Market Rank</th>
              <th className="px-4 py-3 text-left whitespace-nowrap">Volume</th>
              <th className="px-4 py-3 text-left whitespace-nowrap">Total Supply</th>
            </tr>
          </thead>

          <tbody>
            {currentCoins?.map((coin, index) => (
              <CoinsSmmryCard
                key={coin.id}
                coin={coin}
                index={index}
                symbol={symbol}
              />
            ))}
          </tbody>

        </table>
      </div>

      {/* Pagination */}
      <div className="w-full flex justify-center overflow-x-auto">
        <Pagination
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          totalPages={totalPages}
        />
      </div>

    </>
  )}
</div>
  );
}
