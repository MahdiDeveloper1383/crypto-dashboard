"use client";
import React from "react";
import MarketstateCard from "../Cards/MarketstateCard";
import { UseGlobal } from "@/react-query/UseGlobal";

export default function MarketOverview() {
  const { data: globals, isLoading, error } = UseGlobal();
  return (
    <div className="w-full min-w-0 min-h-[100px] shadow-2xl bg-amber-500 shadow-gray-600 rounded-2xl p-3 sm:p-5 flex flex-col justify-center items-center mx-auto mt-6 sm:mt-10 gap-4 sm:gap-5">

  <h3 className="text-2xl sm:text-3xl md:text-4xl text-blue-500 font-bold text-center">
    Market Overview
  </h3>

  <div className="w-full min-w-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 p-2 sm:p-3 rounded-2xl">

    {isLoading && (
      <h3 className="col-span-full text-2xl sm:text-4xl text-yellow-400 text-center">
        Is Loading...
      </h3>
    )}

    {error && (
      <h3 className="col-span-full text-2xl sm:text-4xl text-red-500 text-center">
        Fetching data failed.
      </h3>
    )}

    {!isLoading && !error && (
      <>
        <MarketstateCard
          title="total market"
          value={`$${globals?.data.total_market_cap.usd.toFixed(2)}`}
          change={globals?.data.market_cap_change_percentage_24h_usd.toLocaleString()}
        />

        <MarketstateCard
          title="total volume"
          value={`$${globals?.data.total_volume.usd.toFixed(2)}`}
        />

        <MarketstateCard
          title="active coins"
          value={globals?.data.active_cryptocurrencies}
        />

        <MarketstateCard
          title="markets"
          value={globals?.data.markets}
        />
      </>
    )}

  </div>
</div>
  );
}
