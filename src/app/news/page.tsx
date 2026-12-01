"use client";
import News_Card from "@/Components/Cards/News_Card";
import Footer from "@/Components/layout/Footer";
import Header from "@/Components/layout/Header";
import Pagination from "@/Components/layout/Pagination";
import { usePagination } from "@/Hooks/UsePagition";
import UseNews from "@/react-query/UseNews";
import React, { useState } from "react";

export default function News() {
  const { data: News } = UseNews();
  const TopNews = News?.slice(0, 4);
  const [filter, setfilter] = useState({
    search: "",
    keywords: "",
  });
  const filteredNews =
    News?.filter(
      (n) =>
        n.title.toLowerCase().includes(filter.search.toLowerCase()) &&
        n.keywords.includes(filter.keywords.toLocaleLowerCase())
    ) ?? [];
  const {
    currentItems: currentNews,
    currentPage,
    setCurrentPage,
    totalPages,
  } = usePagination(filteredNews, 8);
  return (
    <React.Fragment>
      <Header />
<div className="w-full min-w-0 flex flex-col gap-6 sm:gap-8 mt-12 sm:mt-20 lg:mt-28 px-3 sm:px-5 lg:px-8">
          <h4 className="mt-5 text-4xl sm:text-5xl font-bold text-center">
          Top News
        </h4>

        <div className="w-full p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center">
          {TopNews?.map((n) => (
            <News_Card News={n} key={n.article_id} />
          ))}
        </div>
      </div>

      <div className="mb-32 min-w-[320px] sm:min-w-[648px] w-full min-h-[500px] mx-auto flex flex-col mt-8 rounded-2xl shadow-md p-5 bg-white dark:bg-gray-900">
        <h4 className="text-4xl sm:text-6xl font-bold text-center text-gray-900 dark:text-white mb-6">
          News
        </h4>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
          <select
            value={filter.keywords}
            onChange={(e) => {
              const value = e.target.value
              if (value === 'all') {
                setfilter({...filter,keywords:'',search:''})
              }
              else{
                setfilter({ ...filter, keywords: e.target.value })
              }
            }}
            className="p-2 px-4 border rounded-full w-full sm:w-auto"
          >
            <option value="all">All</option>
            <option value="crypto">Crypto</option>
            <option value="market">Market</option>
            <option value="bitcoin">Bitcoin</option>
            <option value="ethereum">Ethereum</option>
          </select>

          <input
            type="text"
            placeholder="Search news..."
            className="p-2 px-4 border rounded-full w-full sm:w-64"
            value={filter.search}
            onChange={(e) => setfilter({ ...filter, search: e.target.value })}
          />
        </div>
        <div className="flex-1 ">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {currentNews?.map((n) => (
              <News_Card News={n} key={n.article_id} />
            ))}
          </div>
        </div>
        <Pagination
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          totalPages={totalPages}
        />
      </div>

      <Footer />
    </React.Fragment>
  );
}
