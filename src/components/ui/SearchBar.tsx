"use client";

import { Search } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export function SearchBar() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/restaurants?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <form
      onSubmit={handleSearch}
      className="flex items-center bg-white border-2 border-[#FFD4BA] rounded-2xl overflow-hidden max-w-[520px] shadow-[0_12px_40px_rgba(255,77,0,0.1)] focus-within:border-brand-400 transition-all duration-200"
    >
      <Search size={18} className="text-brand ml-5 shrink-0" />
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Restaurant, cuisine, or chef..."
        className="flex-1 border-none outline-none px-4 py-4 text-[14px] text-[#333] placeholder:text-[#C0B0A8] bg-transparent"
      />
      <button
        type="submit"
        className="bg-brand text-white px-7 py-4 text-[14px] font-bold hover:bg-brand-700 active:scale-95 transition-all duration-150 shrink-0 tracking-wide"
      >
        Search
      </button>
    </form>
  );
}
