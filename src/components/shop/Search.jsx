"use client";
import { useState } from "react";

export default function Search({ onSearch }) {
  const [searchKey, setSearchKey] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(searchKey);
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <label className="block text-xs font-bold text-stone-400 uppercase tracking-[0.15em] mb-2.5">
        Tìm kiếm
      </label>
      <div className="relative">
        <input
          type="search"
          placeholder="Bạn muốn tìm món gì?..."
          value={searchKey}
          onChange={(e) => setSearchKey(e.target.value)}
          className="input-premium pr-10 text-sm"
        />
        <button
          type="submit"
          className="absolute right-1.5 top-1/2 -translate-y-1/2 p-2 rounded-xl bg-gradient-to-r from-amber-700 to-stone-800 text-white hover:from-amber-800 hover:to-black transition-all duration-300 active:scale-90"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
          </svg>
        </button>
      </div>
    </form>
  );
}
