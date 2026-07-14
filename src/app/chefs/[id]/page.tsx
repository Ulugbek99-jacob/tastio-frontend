"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Star, Award } from "lucide-react";
import { useQuery } from "@apollo/client";
import { Footer } from "@/components/layout/Footer";
import { GET_CHEF, GET_RESTAURANTS } from "@/graphql/queries";
import { RestaurantCard } from "@/components/restaurant/RestaurantCard";

const AVATAR_COLORS = [
  { bg: "bg-[#FFF0E8]", text: "text-[#C43A00]", border: "border-[#FFD4BA]" },
  { bg: "bg-[#E6F7F0]", text: "text-[#006B44]", border: "border-[#A8E2CC]" },
  { bg: "bg-[#EDF0FF]", text: "text-[#3348CC]", border: "border-[#B8C4FF]" },
  { bg: "bg-[#FFF8E6]", text: "text-[#B87200]", border: "border-[#F5DFA0]" },
  { bg: "bg-[#F3E8FF]", text: "text-[#7030C0]", border: "border-[#D4AEFF]" },
  { bg: "bg-[#FFE8F2]", text: "text-[#C02860]", border: "border-[#FFB0D0]" },
];

export default function ChefDetailPage({ params }: { params: { id: string } }) {
  const { data, loading, error } = useQuery(GET_CHEF, {
    variables: { id: params.id },
  });

  const { data: restData } = useQuery(GET_RESTAURANTS, {
    variables: { filter: { limit: 60 } },
  });

  const chef = data?.chef;
  const allRestaurants: any[] = restData?.restaurants ?? [];
  const chefRestaurants = allRestaurants.filter((r) => r.chefId === params.id);

  const color = AVATAR_COLORS[0];

  return (
    <>
      <div className="px-8 py-3 bg-white border-b border-[#FFE8DC]">
        <Link href="/chefs" className="inline-flex items-center gap-1.5 text-brand text-sm font-medium hover:underline">
          <ArrowLeft size={15} /> Back to chefs
        </Link>
      </div>

      {loading && (
        <div className="max-w-3xl mx-auto px-8 py-12 animate-pulse space-y-4">
          <div className="flex items-center gap-5">
            <div className="w-24 h-24 rounded-full bg-[#F5F0EE]" />
            <div className="space-y-2 flex-1">
              <div className="h-6 bg-[#F0ECEB] rounded w-1/3" />
              <div className="h-4 bg-[#F0ECEB] rounded w-1/4" />
            </div>
          </div>
        </div>
      )}

      {error && (
        <div className="max-w-3xl mx-auto px-8 py-8">
          <div className="bg-red-50 border border-red-100 text-red-500 text-sm rounded-xl px-4 py-3">
            Chef topilmadi yoki backend ishlamayapti.
          </div>
        </div>
      )}

      {chef && (
        <>
          {/* Hero */}
          <div className="bg-gradient-to-br from-brand-50 to-[#FFFAF7] border-b border-[#FFE8DC] px-8 py-8">
            <div className="max-w-3xl mx-auto flex items-start gap-6">
              <div className="relative shrink-0">
                {chef.imageUrl ? (
                  <div className="w-24 h-24 rounded-full overflow-hidden border-[3px] border-brand-200 shadow-md">
                    <Image
                      src={chef.imageUrl}
                      alt={chef.name}
                      width={96}
                      height={96}
                      className="object-cover w-full h-full"
                    />
                  </div>
                ) : (
                  <div className={`w-24 h-24 rounded-full flex items-center justify-center font-bold text-2xl border-[3px] shadow-md ${color.bg} ${color.text} ${color.border}`}>
                    {chef.initials ?? chef.name?.slice(0, 2).toUpperCase()}
                  </div>
                )}
                {chef.rating >= 4.8 && (
                  <div className="absolute -top-1 -right-1 w-7 h-7 bg-amber-400 rounded-full flex items-center justify-center shadow">
                    <Award size={14} className="text-white" />
                  </div>
                )}
              </div>

              <div className="flex-1">
                <h1 className="text-[26px] font-bold text-[#1A1A1A] tracking-tight leading-tight">{chef.name}</h1>
                <p className="text-[13px] text-[#888] mt-0.5">{chef.specialty}</p>
                <div className="flex items-center gap-2 mt-2">
                  <Star size={13} fill="currentColor" className="text-amber-400" />
                  <span className="text-sm font-semibold text-amber-500">{chef.rating}</span>
                  <span className="text-sm text-[#CCC]">· {chef.reviewCount} reviews</span>
                </div>
                {chef.bio && (
                  <p className="text-sm text-[#666] leading-relaxed mt-4 max-w-xl">{chef.bio}</p>
                )}
              </div>
            </div>
          </div>

          {/* Restaurants */}
          <div className="max-w-3xl mx-auto px-8 py-8">
            {chefRestaurants.length > 0 && (
              <>
                <h2 className="text-[16px] font-bold text-[#1A1A1A] mb-4">Restaurants</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {chefRestaurants.map((r: any) => (
                    <RestaurantCard key={r._id} restaurant={{ ...r, id: r._id }} />
                  ))}
                </div>
              </>
            )}
          </div>
        </>
      )}

      <Footer />
    </>
  );
}
