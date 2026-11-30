import { NextResponse } from "next/server";
import axios from "axios";
import { getCurrentUser } from "@/lib/auth";
import { IUser } from "@/Interfaces/users/users";
import { createPortfolioSnapshot } from "@/lib/portfolio";

export async function POST(req: Request) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { coinId, usdAmount } = await req.json();

    if (
      typeof coinId !== "string" ||
      !coinId.trim() ||
      typeof usdAmount !== "number" ||
      !Number.isFinite(usdAmount) ||
      usdAmount <= 0
    ) {
      return NextResponse.json(
        { message: "Invalid purchase information" },
        { status: 400 },
      );
    }

    const { data: currentUser } = await axios.get<IUser>(
      `${process.env.NEXT_PUBLIC_API_URL}/users/${user.id}`,
    );

    if (currentUser.usdBalance < usdAmount) {
      return NextResponse.json(
        { message: "Insufficient balance" },
        { status: 400 },
      );
    }

    const { data: coin } = await axios.get(
      `https://api.coingecko.com/api/v3/coins/${encodeURIComponent(coinId)}`,
      {
        params: {
          localization: false,
          tickers: false,
          market_data: true,
          community_data: false,
          developer_data: false,
          sparkline: false,
        },
      },
    );

    const coinPrice = coin.market_data?.current_price?.usd;
    const symbol = coin.symbol?.toLowerCase();

    if (
      typeof coinPrice !== "number" ||
      !Number.isFinite(coinPrice) ||
      coinPrice <= 0 ||
      !symbol
    ) {
      return NextResponse.json(
        { message: "Unable to get coin price" },
        { status: 502 },
      );
    }

    const quantity = usdAmount / coinPrice;

    const balances = [...(currentUser.balances ?? [])];

    const existingCoin = balances.find((item) => item.coinId === coinId);

    if (existingCoin) {
      existingCoin.amount += quantity;
      existingCoin.investedUsd += usdAmount;
    } else {
      balances.push({
        coinId,
        symbol,
        amount: quantity,
        investedUsd: usdAmount,
      });
    }

    const newUsdBalance = currentUser.usdBalance - usdAmount;
    const updatedUserData: IUser = {
      ...currentUser,
      usdBalance: newUsdBalance,
      balances,
    };
    const prices: Record<string, number> = {
      [coinId]: coinPrice,
    };

    const otherCoins = balances.filter((item) => item.coinId !== coinId);

    const priceRequests = await Promise.all(
      otherCoins.map(async (item) => {
        const { data } = await axios.get(
          `https://api.coingecko.com/api/v3/simple/price`,
          {
            params: {
              ids: item.coinId,
              vs_currencies: "usd",
            },
          },
        );

        return {
          coinId: item.coinId,
          price: data[item.coinId]?.usd,
        };
      }),
    );

    for (const item of priceRequests) {
      if (typeof item.price !== "number" || !Number.isFinite(item.price)) {
        throw new Error(`Unable to get price for ${item.coinId}`);
      }

      prices[item.coinId] = item.price;
    }
    const snapshot = createPortfolioSnapshot(updatedUserData, prices);

    const newtransactions = {
      id: crypto.randomUUID(),
      coinId,
      symbol,
      type:"buy" as const,
      amount:quantity,
      price:coinPrice,
      total:usdAmount,
      date: new Date().toISOString(),
      status:"completed" as const
    }
    const transactions = [
      ...(currentUser.transactions ?? []),
      newtransactions
    ]
    const { data: updatedUser } = await axios.patch<IUser>(
      `${process.env.NEXT_PUBLIC_API_URL}/users/${currentUser.id}`,
      {
        usdBalance: newUsdBalance,
        balances,
        portfolioHistory: [...(currentUser.portfolioHistory ?? []), snapshot],
        transactions
      },
    );

    return NextResponse.json({
      success: true,
      message: "Purchase completed successfully",
      purchase: {
        coinId,
        symbol,
        quantity,
        price: coinPrice,
        total: usdAmount,
      },
      wallet: {
        usdBalance: updatedUser.usdBalance,
        balances: updatedUser.balances,
        portfolioHistory: updatedUser.portfolioHistory,
        transactions: updatedUser.transactions
      },
    });
  } catch (error) {
    console.error("Buy Coin API Error:", error);

    return NextResponse.json({ message: "Purchase failed" }, { status: 500 });
  }
}
