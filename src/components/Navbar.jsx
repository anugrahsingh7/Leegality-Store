"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <>
      <nav className="bg-[#131921] text-white px-4 py-3 flex items-center justify-between gap-3">
        {/* Store Name */}
        <Link
          href="/"
          className="font-bold text-lg md:text-xl text-white hover:text-[#febd69] transition-colors flex-shrink-0 whitespace-nowrap"
        >
          Leegality Store
        </Link>

        {/* Search Bar (Desktop) */}
        <div className="flex-1 max-w-2xl hidden sm:block">
          <div className="flex">
            <input
              type="text"
              placeholder="Search products..."
              className="flex-1 px-4 py-2.5 rounded-l-md text-gray-900 text-sm outline-none focus:ring-0 bg-white"
            />
            <button className="bg-[#febd69] px-4 py-2.5 rounded-r-md hover:bg-[#f0a500] transition-colors flex items-center justify-center">
              <svg
                className="w-5 h-5 text-gray-900"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Search Button */}
       

        {/* Icons */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <button className="w-10 h-10 flex items-center justify-center hover:bg-white/10 rounded-md transition-colors">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
          </button>

          <button className="w-10 h-10 flex items-center justify-center hover:bg-white/10 rounded-md transition-colors">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Search Bar (Separate Section) */}
      <div className="sm:hidden bg-[#131921] px-4 pb-4">
        <div className="flex">
          <input
            type="text"
            placeholder="Search products..."
            className="flex-1 px-4 py-2.5 rounded-l-md text-gray-900 text-sm outline-none focus:ring-0 bg-white"
          />
          <button className="bg-[#febd69] px-4 py-2.5 rounded-r-md hover:bg-[#f0a500] transition-colors flex items-center justify-center">
            <svg
              className="w-5 h-5 text-gray-900"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </button>
        </div>
      </div>
    </>
  );
}
