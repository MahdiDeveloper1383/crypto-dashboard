import Image from "next/image";
import Link from "next/link";

import React from "react";

export default function Footer() {
  return (
    <footer className="w-full min-w-0 mt-12 sm:mt-16 lg:mt-20 px-4 sm:px-6 divide-y divide-gray-300 dark:divide-gray-700 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 rounded-xl">
      <div className="w-full max-w-7xl flex flex-col lg:flex-row justify-between gap-10 py-8 sm:py-10 mx-auto">
        {/* Brand */}
        <div className="w-full lg:w-1/3">
          <Link
            href="/"
            className="flex items-center justify-center lg:justify-start gap-3"
          >
            <div className="flex items-center justify-center w-12 h-12 shrink-0 rounded-full">
              <Image
                src="/assets/257-2574815_crypto-com-logo-svg-hd-png-download.png"
                alt="Crypto Land"
                width={48}
                height={48}
                className="object-contain"
              />
            </div>

            <span className="text-xl sm:text-2xl font-semibold whitespace-nowrap">
              Crypto Land
            </span>
          </Link>

          <p className="text-sm text-gray-500 dark:text-gray-400 mt-4 text-center lg:text-left max-w-sm mx-auto lg:mx-0">
            Your gateway to cryptocurrency markets, insights and trends.
          </p>
        </div>

        {/* Footer Links */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-8 w-full lg:w-2/3 text-sm">
          {/* Pages */}
          <div className="space-y-3">
            <h3 className="tracking-wide uppercase font-semibold text-gray-900 dark:text-white">
              Pages
            </h3>

            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="hover:text-blue-500 transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/markets"
                  className="hover:text-blue-500 transition-colors"
                >
                  Markets
                </Link>
              </li>
              <li>
                <Link
                  href="/coins"
                  className="hover:text-blue-500 transition-colors"
                >
                  Coins
                </Link>
              </li>
              <li>
                <Link
                  href="/news"
                  className="hover:text-blue-500 transition-colors"
                >
                  News
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-blue-500 transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-blue-500 transition-colors"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-3">
            <h3 className="tracking-wide uppercase font-semibold text-gray-900 dark:text-white">
              Resources
            </h3>

            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:text-blue-500 transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-500 transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-500 transition-colors">
                  API Status
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-500 transition-colors">
                  System Updates
                </a>
              </li>
            </ul>
          </div>

          {/* Developers */}
          <div className="space-y-3">
            <h3 className="tracking-wide uppercase font-semibold text-gray-900 dark:text-white">
              Developers
            </h3>

            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:text-blue-500 transition-colors">
                  API Docs
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-500 transition-colors">
                  Guides
                </a>
              </li>

              <li>
                <Link
                  href="https://github.com/MahdiDeveloper1383"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-500 transition-colors"
                >
                  GitHub
                </Link>
              </li>

              <li>
                <a href="#" className="hover:text-blue-500 transition-colors">
                  Changelog
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div className="space-y-3">
            <h3 className="tracking-wide uppercase font-semibold text-gray-900 dark:text-white">
              Social Media
            </h3>

            <div className="flex items-center gap-3">
              <Link
                href="https://github.com/MahdiDeveloper1383"
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub"
                className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                  <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.08 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.32.47-2.4 1.23-3.25-.12-.3-.54-1.54.12-3.2 0 0 1-.32 3.3 1.24a11.5 11.5 0 0 1 6 0c2.29-1.56 3.29-1.24 3.29-1.24.66 1.66.25 2.9.12 3.2.77.85 1.23 1.93 1.23 3.25 0 4.62-2.8 5.64-5.48 5.94.43.38.81 1.1.81 2.22v3.28c0 .32.22.69.83.57A12 12 0 0 0 12 .5Z" />
                </svg>
              </Link>

              <a
                href="#"
                title="Twitter"
                className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                  <path d="M23.954 4.569a10 10 0 0 1-2.825.775 4.958 4.958 0 0 0 2.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 0 0-8.384 4.482C7.691 8.094 4.066 6.13 1.64 3.161a4.822 4.822 0 0 0-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 0 1-2.228-.616v.061a4.923 4.923 0 0 0 3.946 4.827 4.996 4.996 0 0 1-2.212.085 4.937 4.937 0 0 0 4.604 3.417A9.868 9.868 0 0 1 1.836 19.61c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 0 0 7.557 2.209c9.054 0 13.999-7.496 13.999-13.986 0-.209 0-.42-.015-.63a9.936 9.936 0 0 0 2.46-2.548l-.047-.02z" />
                </svg>
              </a>

              <a
                href="#"
                title="Instagram"
                className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                  <path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm0 2A3.8 3.8 0 0 0 4 7.8v8.4A3.8 3.8 0 0 0 7.8 20h8.4a3.8 3.8 0 0 0 3.8-3.8V7.8A3.8 3.8 0 0 0 16.2 4H7.8zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.5-3a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="py-5 sm:py-6 text-xs sm:text-sm text-center text-gray-500 dark:text-gray-400">
        © {new Date().getFullYear()} Crypto Land. All rights reserved.
      </div>
    </footer>
  );
}
