"use client";
import { useUser } from "@/Hooks/UseUser";
import { Menu, X } from "lucide-react";
import { useTheme } from "next-themes";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function Header() {
  const {user,setUser} = useUser()
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
   const [menuOpen, setMenuOpen] = React.useState(false);
  React.useEffect(() => {
    setMounted(true);
  }, []);
  async function logout() {
    const res = await fetch('/api/users/logout',{
      method:'POST'
    })
    if (res.ok) {
      setUser(null)
      window.location.reload()
    }
  }

  if (!mounted) return null;
  return (
   
<header className="w-full bg-gradient-to-r from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 shadow-xl relative z-50">

  {/* Main Header */}
  <div className="w-full flex items-center justify-between px-3 sm:px-5 lg:px-8 py-3">

    {/* Logo */}
    <Link href="/" className="flex items-center gap-2 shrink-0">
      <Image
        src="/assets/257-2574815_crypto-com-logo-svg-hd-png-download.png"
        alt="Crypto Land Logo"
        width={40}
        height={40}
        className="rounded-full object-cover"
      />

      <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 dark:text-white whitespace-nowrap">
        Crypto Land
      </h1>
    </Link>

    {/* Desktop Navigation */}
    <nav className="hidden xl:flex items-center gap-5 2xl:gap-8 text-gray-800 dark:text-gray-100 font-medium whitespace-nowrap">

      <Link href="/" className="hover:text-blue-500 transition-colors">
        Home
      </Link>

      <Link href="/markets" className="hover:text-blue-500 transition-colors">
        Markets
      </Link>

      <Link href="/coins" className="hover:text-blue-500 transition-colors">
        Coins
      </Link>

      <Link href="/news" className="hover:text-blue-500 transition-colors">
        News
      </Link>

      <Link href="/contact" className="hover:text-blue-500 transition-colors">
        Contact Us
      </Link>

      <Link href="/about" className="hover:text-blue-500 transition-colors">
        About Us
      </Link>

    </nav>

    {/* Actions */}
    <div className="flex items-center gap-2 sm:gap-4 shrink-0">

      {/* Theme Toggle */}
      <label className="flex items-center cursor-pointer">

        <div className="relative">
          <input
            type="checkbox"
            className="sr-only"
            checked={theme === "dark"}
            onChange={() => setTheme(theme === "dark" ? "light" : "dark")}
          />

          <div
            className={`w-10 sm:w-12 h-5 sm:h-6 rounded-full transition-colors ${
              theme === "dark" ? "bg-gray-700" : "bg-gray-300"
            }`}
          />

          <div
            className={`absolute left-1 top-1 w-3 sm:w-4 h-3 sm:h-4 bg-white dark:bg-gray-900 rounded-full transition-transform ${
              theme === "dark" ? "translate-x-5 sm:translate-x-6" : ""
            }`}
          />
        </div>

        <span className="hidden sm:inline ml-2 text-gray-900 dark:text-white text-sm font-medium whitespace-nowrap">
          {theme === "dark" ? "Dark Mode" : "Light Mode"}
        </span>

      </label>

      {/* Desktop User Section */}
      <div className="hidden lg:flex items-center">

        {user ? (
          <div className="flex items-center gap-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 shadow-md">

            <div className="h-9 w-9 flex items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold">
              {user.username.charAt(0).toUpperCase()}
            </div>

            <div className="flex flex-col">
              <span className="text-xs text-gray-500 dark:text-gray-400">
                Welcome
              </span>

              <span className="font-semibold text-sm text-gray-900 dark:text-white">
                {user.username}
              </span>
            </div>

            <Link
              href="/dashboard"
              className="rounded-lg bg-blue-600 px-3 py-2 text-sm text-white hover:bg-blue-700"
            >
              Dashboard
            </Link>

            <button
              onClick={logout}
              className="rounded-lg bg-red-500 px-3 py-2 text-sm text-white hover:bg-red-600"
            >
              Logout
            </button>

          </div>
        ) : (
          <div className="flex border border-gray-300 dark:border-gray-700 rounded-xl overflow-hidden">

            <Link href="/login" className="px-3 py-2 text-sm text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800">
              Login
            </Link>

            <Link href="/signup" className="px-3 py-2 text-sm text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 border-l border-gray-300">
              Sign Up
            </Link>

          </div>
        )}

      </div>

      {/* Mobile User Shortcut */}
      {user && (
        <Link
          href="/dashboard"
          className="lg:hidden flex items-center justify-center w-9 h-9 rounded-full bg-blue-600 text-white font-bold"
        >
          {user.username.charAt(0).toUpperCase()}
        </Link>
      )}

      {/* Mobile Menu Button */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="xl:hidden text-gray-800 dark:text-gray-100 p-1"
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={26} /> : <Menu size={26} />}
      </button>

    </div>
  </div>

  {/* Mobile Navigation */}
  {menuOpen && (
    <div className="xl:hidden flex flex-col gap-4 px-5 py-5 border-t border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 font-medium">

      <Link href="/" onClick={() => setMenuOpen(false)}>Home</Link>
      <Link href="/markets" onClick={() => setMenuOpen(false)}>Markets</Link>
      <Link href="/coins" onClick={() => setMenuOpen(false)}>Coins</Link>
      <Link href="/news" onClick={() => setMenuOpen(false)}>News</Link>
      <Link href="/contact" onClick={() => setMenuOpen(false)}>Contact Us</Link>
      <Link href="/about" onClick={() => setMenuOpen(false)}>About Us</Link>

      <div className="border-t border-gray-200 dark:border-gray-700 pt-4 flex flex-col gap-3">

        {user ? (
          <>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              Welcome, {user.username}
            </span>

            <Link href="/dashboard" onClick={() => setMenuOpen(false)}>
              Dashboard
            </Link>

            <button
              onClick={() => {
                logout();
                setMenuOpen(false);
              }}
              className="text-left text-red-500"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link href="/login" onClick={() => setMenuOpen(false)}>
              Login
            </Link>

            <Link href="/signup" onClick={() => setMenuOpen(false)}>
              Sign Up
            </Link>
          </>
        )}

      </div>

    </div>
  )}

</header>

  );
}
