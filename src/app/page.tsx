"use client";

import Link from "next/link";
import { Award, TrendingUp, ChevronRight } from "lucide-react";
import { useQuery } from "@apollo/client";
import { SearchBar } from "@/components/ui/SearchBar";
import { RestaurantCard } from "@/components/restaurant/RestaurantCard";
import { ChefCard } from "@/components/chef/ChefCard";
import { Footer } from "@/components/layout/Footer";
import { GET_RESTAURANTS, GET_CHEFS } from "@/graphql/queries";
import { CUISINES } from "@/lib/mock-data";

export default function HomePage() {
  const { data: restData } = useQuery(GET_RESTAURANTS, {
    variables: { filter: { limit: 5, sortBy: "rating" } },
  });
  const { data: chefData } = useQuery(GET_CHEFS);

  const restaurants = restData?.restaurants ?? [];
  const chefs = chefData?.chefs ?? [];
  const featured = restaurants[0];
  const trending = restaurants.slice(1, 5);
  const topChefs = chefs.slice(0, 4);

  return (
    <>
      {/* HERO */}
      <section className="relative bg-white border-b border-[#FFE8DC] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute right-0 top-0 w-[600px] h-[600px] rounded-full opacity-30"
            style={{ background: "radial-gradient(circle at 80% 20%, #FFE0D0, transparent 60%)" }} />
          <div className="absolute left-0 bottom-0 w-[400px] h-[400px] rounded-full opacity-20"
            style={{ background: "radial-gradient(circle at 20% 80%, #D0FFE8, transparent 60%)" }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-20">
          <div className="inline-flex items-center gap-1.5 bg-brand-50 border border-brand-200 text-brand-600 text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
            <Award size={12} />
            #1 restaurant discovery platform
          </div>
          <h1 className="text-[44px] md:text-[60px] font-bold leading-[1.05] tracking-[-2.5px] text-[#1A1A1A] mb-5 max-w-[600px]">
            Taste the world,<br />
            one <span style={{ background: "linear-gradient(135deg,#FF4D00,#FF7840)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>dish</span> at<br />
            a <span className="text-teal-600">time</span>
          </h1>
          <p className="text-[16px] text-[#888] leading-relaxed max-w-[440px] mb-10">
            Find top-rated restaurants near you, explore menus, read real reviews,
            and book your table — all in one place.
          </p>
          <SearchBar />
        </div>
      </section>

      {/* STATS */}
      <div className="grid grid-cols-2 md:grid-cols-4 border-b border-[#FFE8DC] bg-white">
        {[
          { n: "12.4K+", l: "Restaurants" },
          { n: "3,200+", l: "Expert Chefs" },
          { n: "98K+",   l: "Reviews" },
          { n: "4.9 ★",  l: "Avg Rating" },
        ].map((s) => (
          <div key={s.l} className="py-6 text-center border-r border-[#FFE8DC] last:border-r-0">
            <p className="text-[24px] font-bold text-brand tracking-tight">{s.n}</p>
            <p className="text-[11px] text-[#BBB] mt-0.5 tracking-wide font-medium uppercase">{s.l}</p>
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* CUISINE CHIPS */}
        <div className="flex gap-2 pt-8 overflow-x-auto scrollbar-none pb-2">
          {CUISINES.map((c) => (
            <Link
              key={c.label}
              href={c.label === "All" ? "/restaurants" : `/restaurants?cuisine=${c.label}`}
              className="flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-xl border-[1.5px] border-[#EEE8E4] bg-white text-[#666] whitespace-nowrap hover:bg-brand hover:border-brand hover:text-white transition-all duration-150 shadow-sm"
            >
              <span>{c.emoji}</span> {c.label}
            </Link>
          ))}
        </div>

        {/* FEATURED */}
        {featured && (
          <section className="mt-10">
            <div className="flex items-center gap-2 mb-4">
              <Award size={16} className="text-brand" />
              <h2 className="text-[18px] font-bold text-[#1A1A1A] tracking-tight">Featured tonight</h2>
            </div>
            <Link href={`/restaurants/${featured._id}`}>
              <div className="relative bg-gradient-to-r from-[#FFF3EE] via-[#FFF8F5] to-[#FFFAF8] border-[1.5px] border-brand-200 rounded-3xl p-6 md:p-8 flex items-center gap-6 hover:shadow-[0_20px_60px_rgba(255,77,0,0.12)] hover:border-brand-400 transition-all duration-300 cursor-pointer overflow-hidden group">
                <div className="absolute right-0 top-0 w-64 h-64 opacity-10 pointer-events-none"
                  style={{ background: "radial-gradient(circle, #FF4D00, transparent 70%)" }} />
                <span className="text-7xl shrink-0 group-hover:scale-110 transition-transform duration-300 drop-shadow">
                  {featured.emoji ?? "🍽"}
                </span>
                <div className="flex-1 min-w-0">
                  <span className="inline-flex items-center gap-1 bg-brand text-white text-[10px] font-bold px-3 py-1 rounded-full mb-3 tracking-widest uppercase">
                    ✦ Tastio Pick
                  </span>
                  <h3 className="text-[22px] font-bold text-[#1A1A1A] mb-1 truncate">{featured.name}</h3>
                  <p className="text-xs text-[#AAA] mb-3">
                    {featured.cuisine} · {featured.address} · {featured.priceRange}
                  </p>
                  <div className="flex items-center gap-3 text-sm">
                    <span className="flex items-center gap-1 text-amber-500 font-semibold">
                      ★ {featured.rating}
                    </span>
                    <span className="text-[#CCC]">·</span>
                    <span className="text-[#AAA] text-xs">{featured.reviewCount} reviews</span>
                    <span className="text-[#CCC]">·</span>
                    <span className="text-teal-600 font-semibold text-xs">Open now</span>
                  </div>
                </div>
                <ChevronRight size={20} className="text-brand shrink-0 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </section>
        )}

        {/* TRENDING */}
        {trending.length > 0 && (
          <section className="mt-12">
            <div className="flex justify-between items-center mb-5">
              <div className="flex items-center gap-2">
                <TrendingUp size={16} className="text-brand" />
                <h2 className="text-[18px] font-bold text-[#1A1A1A] tracking-tight">Trending near you</h2>
              </div>
              <Link href="/restaurants" className="text-xs text-brand font-semibold hover:underline flex items-center gap-1">
                View all <ChevronRight size={13} />
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {trending.map((r: any) => (
                <RestaurantCard key={r._id} restaurant={{ ...r, id: r._id }} />
              ))}
            </div>
          </section>
        )}

        {/* TOP CHEFS */}
        {topChefs.length > 0 && (
          <section className="mt-12 mb-8">
            <div className="flex justify-between items-center mb-5">
              <div className="flex items-center gap-2">
                <Award size={16} className="text-amber-500" />
                <h2 className="text-[18px] font-bold text-[#1A1A1A] tracking-tight">Top chefs on Tastio</h2>
              </div>
              <Link href="/chefs" className="text-xs text-brand font-semibold hover:underline flex items-center gap-1">
                View all <ChevronRight size={13} />
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {topChefs.map((c: any, i: number) => (
                <ChefCard key={c._id} chef={{ ...c, id: c._id }} index={i} />
              ))}
            </div>
          </section>
        )}
      </div>

      <Footer />
    </>
  );
}
