# 🚀 Crypto Dashboard

A modern cryptocurrency dashboard built with **Next.js 15, React, and TypeScript**, featuring real-time market data, portfolio tracking, interactive charts, and simulated trading operations.

🌐 **Live Demo:** [Crypto Dashboard](https://crypto-dashboard-rust-five.vercel.app/)

---

## 📸 Screenshots

### Dashboard Overview
![Dashboard Overview](./public/screenshots/overview.png)

### Portfolio
![Portfolio](./public/screenshots/portfolio.png)

### Transactions
![Transactions](./public/screenshots/transactions.png)

### Watchlist
![Watchlist](./public/screenshots/index.png)

---

## ✨ Features

- **Authentication:** User registration and login with JWT authentication.
- **Protected Routes:** Secure dashboard pages using authentication middleware.
- **Market Overview:** Real-time cryptocurrency prices and market information.
- **Watchlist:** Add and manage favorite cryptocurrencies.
- **Portfolio Management:** Track cryptocurrency holdings, invested amounts, and portfolio performance.
- **Interactive Charts:** Visualize portfolio data and market information using Recharts.
- **Simulated Trading:** Buy and sell cryptocurrencies using virtual funds.
- **Simulated Deposits & Withdrawals:** Manage a virtual USD balance.
- **Transaction History:** Track completed buy and sell operations.
- **Responsive Design:** Optimized dashboard experience across different screen sizes.
- **Dark & Light Mode:** Switch between different interface themes.

---

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 15 | Application framework |
| React | UI development |
| TypeScript | Type safety |
| React Hooks | Component logic and state handling |
| Tailwind CSS | Styling |
| TanStack React Query | Server state management |
| Zustand | Client state management |
| Axios | HTTP requests |
| Recharts | Data visualization |
| JWT | Authentication |
| MockAPI | User data and application data management |
| CoinGecko API | Cryptocurrency market data |

---

## 🔌 APIs & Data

This project integrates two main data sources:

- **CoinGecko API:** Provides cryptocurrency market data and current prices.
- **MockAPI:** Used as a mock backend for storing and managing user information, balances, watchlists, and transaction data.

> **Note:** Deposits, withdrawals, buying, and selling are simulated operations. This project does not process real payments or execute actual cryptocurrency trades.

---

## ⚙️ Getting Started

### Prerequisites

- Node.js
- npm, yarn, pnpm, or bun

### Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate to the project directory:

```bash
cd crypto-dashboard
```

Install dependencies:

```bash
npm install
```

Create a `.env.local` file in the root directory and configure the required environment variables:

```env
NEXT_PUBLIC_API_URL=YOUR_MOCKAPI_URL
```

Add any other environment variables required by your authentication and email API routes. Never commit secret keys or credentials to GitHub.

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🚀 Deployment

The application is deployed on **Vercel**.

[View Live Demo](https://crypto-dashboard-rust-five.vercel.app/)

---

## 👨‍💻 Developer

**Mahdi Mohammadnezhad**

Frontend Developer

- GitHub: [MahdiDeveloper1383](https://github.com/MahdiDeveloper1383)
- LinkedIn: [Mahdi Mohammadnezhad](https://www.linkedin.com/in/mahdi-mohamad-nejad-3013a5351/)

---

⭐ If you find this project interesting, feel free to explore the repository and share your feedback!