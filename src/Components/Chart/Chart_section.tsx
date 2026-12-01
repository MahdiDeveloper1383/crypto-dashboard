"use client";
import React from "react";
import { UseChart } from "../../react-query/UseCharts";
import Chart from "./Chart";
import { convertToMarketPoint } from "../../utils/CovertChart";
import { useSearchChartStore } from "@/zustand/UseSearchChart";

export default function Chart_section() {
  const {
    chartcoin,
    coin,
    setChartcoin,
    setCoin,
    showVolume,
    setShowVolume,
    showMarketCap,
    setShowMarketCap,
  } = useSearchChartStore();
  const { data: chart, isLoading, error } = UseChart(coin);

  return (
    
<div className="w-full min-w-0 mt-8 sm:mt-12 px-3 sm:px-6 text-center">

  {/* Title */}
  <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-green-600 drop-shadow-md mb-8 sm:mb-10">
    Market Chart
  </h2>

  {/* Loading */}
  {isLoading && (
    <h4 className="text-xl sm:text-3xl text-yellow-400 animate-pulse">
      Loading...
    </h4>
  )}

  {/* Error */}
  {error && (
    <h4 className="text-xl sm:text-3xl text-red-500 font-semibold">
      Fetching data failed
    </h4>
  )}

  {!error && !isLoading && (
    <div className="flex flex-col mt-6 sm:mt-8 gap-8 sm:gap-10 min-w-0">

      {chart?.coins.map((coinchart, index) => (
        <React.Fragment key={index}>

          {/* Chart Controls */}
          <div className="flex flex-col lg:flex-row items-center justify-center gap-5 sm:gap-6 mb-3">

            {/* Coin Input */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto">

              <input
                type="text"
                value={chartcoin[0]}
                onChange={(e) =>
                  setChartcoin([e.target.value.toLowerCase()])
                }
                placeholder="Enter coin name"
                className="w-full sm:w-64 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 rounded-lg px-3 py-2.5 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-400"
              />

              <button
                onClick={() => setCoin([chartcoin[0]])}
                className="w-full sm:w-auto bg-green-500 hover:bg-green-600 text-white px-6 py-2.5 rounded-lg shadow-md transition-colors duration-300"
              >
                Save
              </button>

            </div>

            {/* Chart Options */}
            <div className="flex items-center justify-center gap-5 sm:gap-8">

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showMarketCap}
                  onChange={() => setShowMarketCap(!showMarketCap)}
                  className="w-4 h-4 accent-blue-600"
                />

                <span className="text-sm sm:text-base text-blue-800 dark:text-blue-400 font-medium whitespace-nowrap">
                  Market Cap
                </span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showVolume}
                  onChange={() => setShowVolume(!showVolume)}
                  className="w-4 h-4 accent-red-600"
                />

                <span className="text-sm sm:text-base text-red-500 font-medium whitespace-nowrap">
                  Volume
                </span>
              </label>

            </div>

          </div>

          {/* Chart Container */}
          <div className="w-full min-w-0 max-w-[1200px] mx-auto bg-white dark:bg-gray-800 p-3 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl shadow-lg overflow-hidden">

            <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-700 dark:text-gray-200 mb-5">
              {coin[index].toUpperCase()}
            </h3>

            <div className="w-full min-w-0">
              <Chart
                data={convertToMarketPoint(coinchart)}
                showMarketCap={showMarketCap}
                showVolume={showVolume}
              />
            </div>

          </div>

        </React.Fragment>
      ))}

    </div>
  )}

</div>

  );
}
