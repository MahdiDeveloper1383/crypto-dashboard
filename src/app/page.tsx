'use client'
import React from "react";
import Header from "@/Components/layout/Header";
import GlobalMarketTable from "@/Components/Home/overviewtable";
import TopCoins from "@/Components/Home/TopCoins";
import Chart_section from "@/Components/Chart/Chart_section";
import TopTrends from "@/Components/Home/TopTrends";
import UseNews from "@/react-query/UseNews";
import News_Card from "@/Components/Cards/News_Card";
import Footer from "@/Components/layout/Footer";
import Link from "next/link";

export default function Home() {
  const {data} = UseNews()
  const News = data?.slice(0,7)
  return (
    <React.Fragment>
      <Header/>
      <GlobalMarketTable/>
      <TopCoins/>
      <Chart_section/>
      <TopTrends/>
     
<div className="w-full min-w-0 flex flex-col gap-6 sm:gap-8 mt-12 sm:mt-20 lg:mt-28 px-3 sm:px-5 lg:px-8">

  {/* Section Title */}
  <h4 className="text-center text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-600 dark:text-gray-200">
    News
  </h4>

  {/* News Grid */}
  <div className="w-full max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">

    {News?.map((n) => (
      <News_Card key={n.article_id} News={n} />
    ))}

  </div>

  {/* More News Link */}
  <div className="flex justify-center mt-2 sm:mt-4">

    <Link
      href="/news"
      className="text-lg sm:text-xl lg:text-2xl font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors text-center"
    >
      Click for more News →
    </Link>

  </div>

</div>

      <Footer/>
    </React.Fragment>
  );
}
