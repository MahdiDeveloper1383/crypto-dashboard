import { useUser } from "@/Hooks/UseUser";
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import React from "react";

export default function Transactions() {
  const { user } = useUser();
  const transactions = user?.transactions ?? [];
  const bought = transactions
    .filter((tx) => tx.type === "buy")
    .reduce((total, tx) => total + tx.total, 0);
  const sold = transactions
    .filter((tx) => tx.type === "sell")
    .reduce((total, tx) => total + tx.total, 0);

  return (
    <div className="w-full min-h-screen rounded-2xl bg-white shadow-sm border border-gray-100">
      <div className="w-full flex flex-col p-5 gap-6">
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h3 className="text-2xl font-bold text-gray-800">
              Recent Transactions
            </h3>

            <span className="text-sm text-gray-500">
              Manage and track your activity
            </span>
          </div>

          <span className="shrink-0 rounded-full border border-green-100 bg-green-50 px-4 py-2 text-sm font-medium text-green-600">
            All activity
          </span>
        </div>
        <div className="flex flex-row justify-between items-center text-center gap-3 p-5">
          <div className="flex flex-col gap-1">
            <p className="text-xl font-medium">Total transactions</p>
            <span className="text-xl font-bold">
              {user?.transactions.length}
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-xl font-medium">Total bought</p>
            <span className="text-xl text-green-600 font-bold">
              $
              {bought.toLocaleString("en-US", {
                maximumFractionDigits: 2,
                maximumSignificantDigits: 2,
              })}
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-xl font-medium">Total sold</p>
            <span className="text-xl text-red-600 font-bold">
              $
              {sold.toLocaleString("en-US", {
                maximumFractionDigits: 2,
                maximumSignificantDigits: 2,
              })}
            </span>
          </div>
        </div>
      </div>
      <hr className="border-gray-300" />
      <div className="w-full flex flex-col gap-4 p-5">
        <h3 className="text-2xl font-bold text-gray-800">
          Transaction History
        </h3>
        <div className="flex flex-row gap-2">
          <button className="shrink-0 rounded-full w-fit px-4 py-0.5 border border-green-100 text-sm cursor-pointer bg-gray-100 p-2">
            All
          </button>
          <button className="shrink-0 rounded-full w-fit px-4 py-0.5 border border-green-100 text-sm cursor-pointer bg-green-200 p-2">
            Buy
          </button>
          <button className="shrink-0 rounded-full w-fit px-4 py-0.5 border border-green-100 text-sm cursor-pointer bg-red-400 p-2">
            Sell
          </button>
        </div>
        <div className="flex flex-col divide-y divide-gray-100">
          {transactions.map((transaction) => (
            <div
              key={transaction.id}
              className="flex items-center justify-between py-4 gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 shrink-0 rounded-xl bg-gray-100 flex items-center justify-center text-sm font-semibold text-gray-600">
                  {transaction.type === "buy" ? (
                    <ArrowUpRight color="green" />
                  ) : (
                    <ArrowDownLeft color="red" />
                  )}
                </div>
                <div className="flex flex-col shrink-0">
                  <h5 className="font-normal">
                    {transaction.coinId.charAt(0).toUpperCase() +
                      transaction.coinId.slice(1)}
                  </h5>
                  <p className=" uppercase">
                    {transaction.symbol} {transaction.amount.toFixed(2)}
                  </p>
                </div>
              </div>
              <div className="flex flex-col text-center">
                <h5
                  className={`text-xl font-bold ${transaction.type === "buy" ? "text-green-600" : "text-red-600"}`}
                >
                  ${transaction.total}
                </h5>
                <p className="text-sm">
                  {new Date(transaction.date).toLocaleDateString("en-GB", {
                    year: "numeric",
                    month: "2-digit",
                    day: "2-digit",
                  })}
                </p>{" "}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
