"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import DashboardContent from "./Components/DashboardContent";
import { useUser } from "@/Hooks/UseUser";
import { useTheme } from "next-themes";
import {
  ArrowLeftRight,
  ChartCandlestick,
  Home,
  Settings,
  Star,
  Wallet,
} from "lucide-react";
import Link from "next/link";

export default function Dashboard() {
  const router = useRouter();
  const { user } = useUser();
  const { theme, setTheme } = useTheme();
  const [activeTab, setActiveTab] = useState("Overview");
  const menu = [
    { name: "Overview", icon: <Home /> },
    { name: "Portfolio", icon: <ChartCandlestick /> },
    { name: "Watchlist", icon: <Star /> },
    { name: "Wallet", icon: <Wallet /> },
    { name: "Transactions", icon: <ArrowLeftRight /> },
    { name: "Settings", icon: <Settings /> },
  ];
  return (
    <>
      {/* Header */}
      <header className="w-full min-h-16 sm:min-h-20 bg-gray-100 dark:bg-gray-950">
        <div className="w-full flex flex-wrap justify-between items-center gap-3 px-3 sm:px-6 py-3">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 sm:gap-3">
            <Image
              src="/assets/257-2574815_crypto-com-logo-svg-hd-png-download.png"
              alt="logo"
              width={40}
              height={40}
              className="rounded-full"
            />

            <h2 className="text-lg sm:text-xl font-bold text-black dark:text-white">
              Crypto Land
            </h2>
          </Link>

          {/* Welcome */}
          <div className="order-3 sm:order-2 w-full sm:w-auto text-center sm:text-left">
            <h4 className="text-base sm:text-xl md:text-2xl text-gray-700 dark:text-gray-200">
              Welcome {user?.username}!
            </h4>
          </div>

          {/* Theme Toggle */}
          <label className="order-2 sm:order-3 flex items-center cursor-pointer">
            <div className="relative">
              <input
                type="checkbox"
                className="sr-only"
                checked={theme === "dark"}
                onChange={() => setTheme(theme === "dark" ? "light" : "dark")}
              />

              <div
                className={`w-11 h-6 rounded-full transition-colors duration-300 ${
                  theme === "dark" ? "bg-gray-700" : "bg-gray-300"
                }`}
              />

              <div
                className={`absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 ${
                  theme === "dark" ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </div>

            <span className="ml-2 text-gray-900 dark:text-white font-medium text-xs sm:text-sm whitespace-nowrap">
              {theme === "dark" ? "Dark Mode" : "Light Mode"}
            </span>
          </label>
        </div>
      </header>

      {/* Dashboard Layout */}
      <div className="flex flex-col md:flex-row min-h-screen mt-2 gap-2">
        {/* Desktop Sidebar */}
        <aside className="hidden md:flex md:w-60 lg:w-72 shrink-0 flex-col rounded-2xl dark:bg-gray-900 bg-white transition-colors border border-gray-200 dark:border-gray-800 shadow-lg">
          <div className="flex items-center gap-3 px-4 lg:px-6 py-6 border-b border-gray-200 dark:border-gray-800">
            <Image
              src="/assets/257-2574815_crypto-com-logo-svg-hd-png-download.png"
              alt="logo"
              width={45}
              height={45}
              className="rounded-full"
            />

            <h2 className="text-lg lg:text-xl font-bold text-black dark:text-white">
              Crypto Land
            </h2>
          </div>

          <nav className="flex-1 px-3 lg:px-4 py-6 space-y-2">
            {menu.map((item) => (
              <button
                key={item.name}
                onClick={() => setActiveTab(item.name)}
                className={`flex items-center gap-3 cursor-pointer rounded-xl px-3 lg:px-4 py-3 w-full font-medium transition-all text-sm lg:text-base
            ${
              activeTab === item.name
                ? "bg-blue-600 text-white shadow-lg"
                : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
            }`}
              >
                <span>{item.icon}</span>
                {item.name}
              </button>
            ))}
          </nav>

          <div className="p-4 border-t border-gray-200 dark:border-gray-800">
            <button
              onClick={() => router.push("/")}
              className="w-full rounded-xl bg-red-500 py-3 font-semibold text-white transition hover:bg-red-600"
            >
              ← Back to Site
            </button>
          </div>
        </aside>

        {/* Mobile Navigation */}
        <nav className="md:hidden w-full flex gap-2 overflow-x-auto p-2 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800">
          {menu.map((item) => (
            <button
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              className={`flex shrink-0 items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium transition-all
          ${
            activeTab === item.name
              ? "bg-blue-600 text-white"
              : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
          }`}
            >
              <span>{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        {/* Main Content */}
        <main className="flex-1 min-w-0 p-3 sm:p-5 lg:p-8">
          <DashboardContent activeTab={activeTab} />
        </main>
      </div>
    </>
  );
}
