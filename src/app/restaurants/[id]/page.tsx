"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Star, MapPin, Calendar, Heart, Share2 } from "lucide-react";
import { useQuery } from "@apollo/client";
import { Footer } from "@/components/layout/Footer";
import { GET_RESTAURANT, GET_CHEF } from "@/graphql/queries";

function ChefSection({ chefId }: { chefId: string }) {
  const { data } = useQuery(GET_CHEF, { variables: { id: chefId }, skip: !chefId });
  const chef = data?.chef;
  if (!chef) return null;
  return (
    <div className="bg-brand-50 border border-brand-200 rounded-xl p-4 mb-7 flex items-start gap-4">
      <div className="w-10 h-10 rounded-full bg-brand-100 text-brand-700 border-2 border-brand-200 flex items-center justify-center font-medium text-sm shrink-0">
        {chef.initials ?? chef.name.slice(0, 2).toUpperCase()}
      </div>
      <div>
        <p className="text-xs text-[#AAA] mb-0.5">Head Chef</p>
        <p className="font-medium text-sm text-[#1A1A1A]">{chef.name}</p>
        <p className="text-xs text-[#888] mt-1 leading-relaxed">{chef.bio}</p>
      </div>
    </div>
  );
}

const STATUS_COLORS: Record<string, string> = {
  open: "text-teal-600",
  busy: "text-amber-600",
  closed: "text-red-500",
};

export default function RestaurantDetailPage({ params }: { params: { id: string } }) {
  const { data, loading, error } = useQuery(GET_RESTAURANT, {
    variables: { id: params.id },
  });

  const restaurant = data?.restaurant;

  return (
    <>
      <div className="px-8 py-3 bg-white border-b border-[#FFE8DC]">
        <Link href="/restaurants" className="inline-flex items-center gap-1.5 text-brand text-sm font-medium hover:underline">
          <ArrowLeft size={15} /> Back to restaurants
        </Link>
      </div>

      {loading && (
        <div className="max-w-4xl mx-auto px-8 py-12 animate-pulse space-y-4">
          <div className="h-48 bg-[#F5F0EE] rounded-2xl" />
          <div className="h-6 bg-[#F0ECEB] rounded w-1/2" />
          <div className="h-4 bg-[#F0ECEB] rounded w-1/3" />
        </div>
      )}

      {error && (
        <div className="max-w-4xl mx-auto px-8 py-8">
          <div className="bg-red-50 border border-red-100 text-red-500 text-sm rounded-xl px-4 py-3">
            Failed to load restaurant. It may not exist or the backend is not running.
          </div>
        </div>
      )}

      {restaurant && (
        <>
          <div className="bg-gradient-to-br from-brand-50 to-[#FFFAF7] border-b border-[#FFE8DC] px-8 py-7">
            <div className="max-w-4xl mx-auto">
              <div className="w-full h-56 rounded-2xl overflow-hidden mb-5 relative border-[1.5px] border-brand-200">
                {restaurant.imageUrl ? (
                  <Image
                    src={restaurant.imageUrl}
                    alt={restaurant.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 800px"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-brand-100 to-brand-50 flex items-center justify-center text-[80px]">
                    {restaurant.emoji ?? "🍽"}
                  </div>
                )}
              </div>
              <h1 className="text-[26px] font-medium text-[#1A1A1A] tracking-tight mb-2">
                {restaurant.name}
              </h1>
              <div className="flex items-center gap-3 flex-wrap text-xs text-[#AAA] mb-4">
                <span className={`font-medium flex items-center gap-1 ${STATUS_COLORS[restaurant.status] ?? ""}`}>
                  <span className="w-1.5 h-1.5 rounded-full bg-current inline-block" />
                  {restaurant.status === "open" ? "Open now" : restaurant.status === "busy" ? "Busy" : "Closed"}
                </span>
                <span className="text-amber-500 flex items-center gap-0.5">
                  <Star size={11} fill="currentColor" /> {restaurant.rating}
                </span>
                <span>{restaurant.reviewCount} reviews</span>
                <span>{restaurant.cuisine}</span>
                <span>{restaurant.priceRange}</span>
                {restaurant.address && (
                  <span className="flex items-center gap-1"><MapPin size={10} />{restaurant.address}</span>
                )}
              </div>
              <div className="flex gap-2 flex-wrap">
                <button className="btn-primary flex items-center gap-2 text-sm">
                  <Calendar size={15} /> Reserve a table
                </button>
                <button className="btn-outline flex items-center gap-2 text-sm">
                  <Heart size={15} /> Save
                </button>
                <button
                  className="btn-outline flex items-center gap-2 text-sm"
                  onClick={() => navigator.clipboard?.writeText(window.location.href)}
                >
                  <Share2 size={15} /> Share
                </button>
              </div>
            </div>
          </div>

          <div className="max-w-4xl mx-auto px-8 py-7">
            {restaurant.description && (
              <p className="text-sm text-[#666] leading-relaxed mb-7">{restaurant.description}</p>
            )}
            {restaurant.chefId && <ChefSection chefId={restaurant.chefId} />}
            {restaurant.phone && (
              <p className="text-sm text-[#666] mb-2">
                <span className="font-medium text-[#333]">Phone:</span>{" "}
                <a href={`tel:${restaurant.phone}`} className="text-brand hover:underline">{restaurant.phone}</a>
              </p>
            )}
            {restaurant.website && (
              <p className="text-sm text-[#666]">
                <span className="font-medium text-[#333]">Website:</span>{" "}
                <a href={restaurant.website} target="_blank" rel="noopener noreferrer" className="text-brand hover:underline">{restaurant.website}</a>
              </p>
            )}
          </div>
        </>
      )}

      <Footer />
    </>
  );
}
