'use client'
import React, { useState } from 'react'
import { UseTrend } from '@/react-query/UseTrend'
import { Coin, NFT } from '@/Interfaces/crypto/trend'

export default function TopTrends() {
  const [activeTab, setActiveTab] = useState<'coins' | 'nfts'>('coins')
  const {data} = UseTrend()
const list: Coin[] | NFT[] =
  activeTab === 'coins' ? data?.coins ?? [] : data?.nfts ?? [];
    
  return (
  
<section className="w-full min-w-0 mt-8 sm:mt-12 mb-8 sm:mb-10 px-3 sm:px-5 lg:px-8 flex flex-col items-center text-center gap-6 sm:gap-8">

  {/* Title */}
  <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white drop-shadow-sm">
    Top Trends
  </h2>

  {/* Tabs */}
  <div className="flex gap-2 sm:gap-4 bg-gray-100 dark:bg-gray-800 p-1.5 sm:p-2 rounded-full shadow-inner">

    <button
      onClick={() => setActiveTab("coins")}
      className={`px-6 sm:px-8 py-2 rounded-full text-sm sm:text-base lg:text-lg font-semibold transition-all duration-300 ${
        activeTab === "coins"
          ? "bg-green-500 text-white shadow-md"
          : "text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
      }`}
    >
      Coins
    </button>

    <button
      onClick={() => setActiveTab("nfts")}
      className={`px-6 sm:px-8 py-2 rounded-full text-sm sm:text-base lg:text-lg font-semibold transition-all duration-300 ${
        activeTab === "nfts"
          ? "bg-green-500 text-white shadow-md"
          : "text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
      }`}
    >
      NFTs
    </button>

  </div>

  {/* Trends Container */}
  <div className="w-full min-w-0 max-w-7xl min-h-[400px] sm:min-h-[500px] bg-white dark:bg-gray-900 rounded-xl sm:rounded-2xl shadow-xl p-3 sm:p-5 lg:p-6">

    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-5 lg:gap-6">

      {list.map((item) => (

        <li
          key={activeTab === "coins"
            ? (item as Coin).item.id
            : (item as NFT).id}
          className="min-w-0 bg-gray-100 dark:bg-gray-800 hover:scale-[1.02] transition-transform duration-300 rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-6 flex flex-col justify-center items-center text-gray-800 dark:text-white"
        >

          {activeTab === "coins" ? (
            <>

              <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-2 break-words">
                {(item as Coin).item.name}
              </h3>

              <p className="text-green-500 font-semibold text-base sm:text-lg lg:text-xl mb-2">
                ${(item as Coin).item.data?.price.toFixed(4)}
              </p>

              <p className="text-sm opacity-80">
                Rank #{(item as Coin).item.market_cap_rank}
              </p>

            </>
          ) : (
            <>

              <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-2 break-words">
                {(item as NFT).name}
              </h3>

              <p className="text-green-500 font-semibold text-base sm:text-lg lg:text-xl mb-2">
                {(item as NFT).data?.floor_price}
              </p>

              <p className="text-sm opacity-80">
                Symbol: {(item as NFT).symbol.toUpperCase()}
              </p>

            </>
          )}

        </li>

      ))}

    </ul>

  </div>

</section>

  )
}
