'use client'
import { UseGlobal } from "../../react-query/UseGlobal";

export default function GlobalMarketTable() {
    const {data,error,isLoading} = UseGlobal()
  return (
   
<div className="w-full min-w-0 flex justify-center mt-6 sm:mt-12 px-2 sm:px-4">

  <div className="overflow-x-auto shadow-lg rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 w-full max-w-6xl">

    {error && (
      <p className="text-xl sm:text-3xl text-red-600 text-center p-6">
        Fetching data failed
      </p>
    )}

    {isLoading && (
      <p className="text-xl sm:text-3xl text-yellow-500 text-center p-6">
        Is Loading...
      </p>
    )}

    {!error && !isLoading && (
      <table className="w-full min-w-[900px] border-collapse text-sm text-gray-700 dark:text-gray-200">

        <thead className="bg-gradient-to-r from-indigo-500 to-blue-800 text-white text-center">
          <tr>
            <th className="px-4 py-4 font-semibold whitespace-nowrap">Active Cryptocurrencies</th>
            <th className="px-4 py-4 font-semibold whitespace-nowrap">Markets</th>
            <th className="px-4 py-4 font-semibold whitespace-nowrap">Total Market Cap (USD)</th>
            <th className="px-4 py-4 font-semibold whitespace-nowrap">24h Volume (USD)</th>
            <th className="px-4 py-4 font-semibold whitespace-nowrap">Market Cap Change (24h)</th>
            <th className="px-4 py-4 font-semibold whitespace-nowrap">BTC Dominance</th>
            <th className="px-4 py-4 font-semibold whitespace-nowrap">ETH Dominance</th>
            <th className="px-4 py-4 font-semibold whitespace-nowrap">Last Updated</th>
          </tr>
        </thead>

        <tbody>
          <tr className="bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-center">

            <td className="border-t border-gray-200 dark:border-gray-700 px-4 py-4 font-medium">
              {data?.data.active_cryptocurrencies}
            </td>

            <td className="border-t border-gray-200 dark:border-gray-700 px-4 py-4">
              {data?.data.markets}
            </td>

            <td className="border-t border-gray-200 dark:border-gray-700 px-4 py-4 text-green-600 font-semibold whitespace-nowrap">
              ${data?.data.total_market_cap.usd.toFixed(2)}
            </td>

            <td className="border-t border-gray-200 dark:border-gray-700 px-4 py-4 text-blue-600 font-semibold whitespace-nowrap">
              ${data?.data.total_volume.usd.toLocaleString()}
            </td>

            <td className="border-t border-gray-200 dark:border-gray-700 px-4 py-4 text-emerald-600 font-semibold whitespace-nowrap">
              %{data?.data.market_cap_change_percentage_24h_usd.toFixed(2)}
            </td>

            <td className="border-t border-gray-200 dark:border-gray-700 px-4 py-4 text-yellow-600 whitespace-nowrap">
              %{data?.data.market_cap_percentage.btc.toFixed(2)}
            </td>

            <td className="border-t border-gray-200 dark:border-gray-700 px-4 py-4 text-indigo-600 whitespace-nowrap">
              %{data?.data.market_cap_percentage.eth.toFixed(2)}
            </td>

            <td className="border-t border-gray-200 dark:border-gray-700 px-4 py-4 text-gray-500 whitespace-nowrap">
              2025-06-28
            </td>

          </tr>
        </tbody>

      </table>
    )}

  </div>
</div>

  );
}
