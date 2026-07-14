"use client";

import { useState } from "react";
import { useQuery } from "@apollo/client";
import { RestaurantCard } from "@/components/restaurant/RestaurantCard";
import { Footer } from "@/components/layout/Footer";
import { GET_RESTAURANTS } from "@/graphql/queries";
import { clsx } from "clsx";

const COUNTRIES: { cuisine: string; flag: string; country: string }[] = [
  { cuisine: "Italian",   flag: "🇮🇹", country: "Italy" },
  { cuisine: "Japanese",  flag: "🇯🇵", country: "Japan" },
  { cuisine: "Indian",    flag: "🇮🇳", country: "India" },
  { cuisine: "French",    flag: "🇫🇷", country: "France" },
  { cuisine: "Mexican",   flag: "🇲🇽", country: "Mexico" },
  { cuisine: "Chinese",   flag: "🇨🇳", country: "China" },
  { cuisine: "American",  flag: "🇺🇸", country: "USA" },
  { cuisine: "Turkish",   flag: "🇹🇷", country: "Turkey" },
  { cuisine: "Thai",      flag: "🇹🇭", country: "Thailand" },
  { cuisine: "Korean",    flag: "🇰🇷", country: "Korea" },
];

const SORTS = ["Rating", "Newest"];

export default function RestaurantsPage() {
  const [selected, setSelected] = useState<string | null>(null);
  const [sort, setSort] = useState("Rating");

  const filter = {
    ...(selected && { cuisine: selected }),
    sortBy: sort === "Newest" ? "newest" : "rating",
    limit: 60,
  };

  const { data, loading, error } = useQuery(GET_RESTAURANTS, { variables: { filter } });
  const restaurants: any[] = data?.restaurants ?? [];

  // Group by cuisine
  const grouped: Record<string, any[]> = {};
  restaurants.forEach((r) => {
    if (!grouped[r.cuisine]) grouped[r.cuisine] = [];
    grouped[r.cuisine].push(r);
  });

  // Order groups by COUNTRIES order
  const orderedCuisines = selected
    ? [selected]
    : COUNTRIES.map((c) => c.cuisine).filter((c) => grouped[c]);

  const getMeta = (cuisine: string) =>
    COUNTRIES.find((c) => c.cuisine === cuisine) ?? { flag: "🍽", country: cuisine };

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-[28px] font-bold text-[#1A1A1A] tracking-tight">Restaurants by Country</h1>
          <p className="text-[13px] text-[#AAA] mt-1">
            {loading ? "Loading..." : `${restaurants.length} restaurants across ${Object.keys(grouped).length} cuisines`}
          </p>
        </div>

        {/* Country filter */}
        <div className="flex gap-2 mb-4 overflow-x-auto scrollbar-none pb-2">
          <button
            onClick={() => setSelected(null)}
            className={clsx(
              "flex items-center gap-2 whitespace-nowrap text-sm font-semibold px-4 py-2.5 rounded-xl border-[1.5px] transition-all duration-150 shrink-0",
              !selected
                ? "bg-[#1A1A1A] text-white border-[#1A1A1A] shadow-md"
                : "bg-white text-[#666] border-[#EEE8E4] hover:border-[#999]"
            )}
          >
            🌍 All countries
          </button>
          {COUNTRIES.map((c) => (
            <button
              key={c.cuisine}
              onClick={() => setSelected(selected === c.cuisine ? null : c.cuisine)}
              className={clsx(
                "flex items-center gap-2 whitespace-nowrap text-sm font-semibold px-4 py-2.5 rounded-xl border-[1.5px] transition-all duration-150 shrink-0",
                selected === c.cuisine
                  ? "bg-brand text-white border-brand shadow-[0_4px_12px_rgba(255,77,0,0.3)]"
                  : "bg-white text-[#555] border-[#EEE8E4] hover:border-brand-200 hover:text-brand"
              )}
            >
              <span className="text-base">{c.flag}</span>
              {c.country}
            </button>
          ))}
        </div>

        {/* Sort */}
        <div className="flex gap-2 mb-8">
          {SORTS.map((s) => (
            <button
              key={s}
              onClick={() => setSort(s)}
              className={clsx(
                "text-xs font-semibold px-3 py-1.5 rounded-lg border-[1.5px] transition-all",
                sort === s
                  ? "bg-brand-50 text-brand border-brand-200"
                  : "bg-white text-[#666] border-[#EEE8E4] hover:border-brand-200"
              )}
            >
              {s === "Rating" ? "⭐ Top Rated" : "🕐 Newest"}
            </button>
          ))}
        </div>

        {error && (
          <div className="bg-red-50 border border-red-100 text-red-500 text-sm rounded-xl px-4 py-3 mb-6">
            Failed to load restaurants. Make sure the backend is running.
          </div>
        )}

        {loading ? (
          <div className="space-y-10">
            {[...Array(3)].map((_, i) => (
              <div key={i}>
                <div className="h-6 w-40 bg-[#F0ECEB] rounded-lg mb-4 animate-pulse" />
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[...Array(4)].map((_, j) => (
                    <div key={j} className="card animate-pulse overflow-hidden">
                      <div className="h-40 bg-[#F5F0EE]" />
                      <div className="p-4 space-y-2.5">
                        <div className="h-3.5 bg-[#F0ECEB] rounded w-3/4" />
                        <div className="h-2.5 bg-[#F0ECEB] rounded w-1/2" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-12">
            {orderedCuisines.map((cuisine) => {
              const meta = getMeta(cuisine);
              const items = grouped[cuisine] ?? [];
              return (
                <section key={cuisine}>
                  {/* Country header */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{meta.flag}</span>
                      <div>
                        <h2 className="text-[20px] font-bold text-[#1A1A1A] leading-tight">{meta.country}</h2>
                        <p className="text-[12px] text-[#AAA]">{cuisine} cuisine · {items.length} restaurants</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {items.map((r: any) => (
                      <RestaurantCard key={r._id} restaurant={{ ...r, id: r._id }} />
                    ))}
                  </div>

                  <div className="mt-6 border-b border-[#F5EDE8]" />
                </section>
              );
            })}
          </div>
        )}

        {!loading && restaurants.length === 0 && !error && (
          <div className="text-center py-20">
            <p className="text-5xl mb-4">🍽</p>
            <p className="text-[#AAA] text-sm">No restaurants found.</p>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}
