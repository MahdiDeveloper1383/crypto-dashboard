"use client";
import React, { useEffect } from "react";
import { usePagination } from "@/Hooks/UsePagition";
import { UseMarket } from "@/react-query/UseMarket";
import MarketCoinstableCard from "../Cards/MarketCoinstableCard";
import Pagination from "../layout/Pagination";
import { useCoinFilterStore } from "@/zustand/UseCoinFilterStore";

export default function MarketCointable() {
  const { data: Coins, isLoading, error } = UseMarket("usd");
  const {
    filteredCoins,
    setCoins,
    search,
    sortBy,
    sortType,
    setSearch,
    setSortBy,
    setSortType
  } = useCoinFilterStore();

  useEffect(() => {
    if (Coins) setCoins(Coins.slice(0, 20));
  }, [Coins, setCoins]);
  const {
    currentItems: currentCoins,
    currentPage,
    setCurrentPage,
    totalPages,
  } = usePagination(filteredCoins, 10);

  return (
    <React.Fragment>
      <div className="mt-8 sm:mt-12 md:mt-20 w-full min-w-0 max-w-[1450px] mx-auto shadow-2xl rounded-2xl overflow-hidden bg-white dark:bg-gray-900">

  {/* Search and Filters */}
  <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between w-full gap-4 p-3 sm:p-5">

    <input
      type="text"
      placeholder="Search for a coin..."
      className="w-full lg:w-[300px] p-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white dark:border-gray-700"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full lg:w-auto">

      <select
        className="w-full p-2.5 border border-gray-300 rounded-xl focus:outline-none dark:bg-gray-800 dark:text-white dark:border-gray-700"
        value={sortType}
        onChange={(e) => setSortType(e.target.value)}
      >
        <option value="">All Coins</option>
        <option value="top_gainers">Top Gainers</option>
        <option value="top_losers">Top Losers</option>
        <option value="high_volume">High Volume</option>
      </select>

      <select
        className="w-full p-2.5 border border-gray-300 rounded-xl focus:outline-none dark:bg-gray-800 dark:text-white dark:border-gray-700"
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
      >
        <option value="market_cap_asc">Market Cap ↑</option>
        <option value="market_cap_desc">Market Cap ↓</option>
        <option value="price_asc">Price ↑</option>
        <option value="price_desc">Price ↓</option>
      </select>

    </div>
  </div>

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

  {/* Coins Table */}
  {!isLoading && !error && (
    <div className="w-full overflow-x-auto">
      <table className="w-full min-w-[750px] text-sm text-gray-700 dark:text-gray-200">

        <thead className="bg-gradient-to-r from-indigo-400 to-blue-600 text-white">
          <tr>
            <th className="px-4 py-3 text-center whitespace-nowrap">#</th>
            <th className="px-4 py-3 text-left whitespace-nowrap">Coin</th>
            <th className="px-4 py-3 text-left whitespace-nowrap">Price</th>
            <th className="px-4 py-3 text-left whitespace-nowrap">%24h</th>
            <th className="px-4 py-3 text-left whitespace-nowrap">Market Cap</th>
            <th className="px-4 py-3 text-left whitespace-nowrap">Volume</th>
          </tr>
        </thead>

        <tbody>
          {currentCoins?.map((coin, index) => (
            <MarketCoinstableCard
              coin={coin}
              index={index}
              key={coin.id}
            />
          ))}
        </tbody>

      </table>
    </div>
  )}

</div>
      <Pagination
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        totalPages={totalPages}
      />
    </React.Fragment>
  );
}
