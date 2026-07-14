"use client";

import { useQuery } from "@apollo/client";
import { ChefCard } from "@/components/chef/ChefCard";
import { Footer } from "@/components/layout/Footer";
import { GET_CHEFS } from "@/graphql/queries";

export default function ChefsPage() {
  const { data, loading, error } = useQuery(GET_CHEFS);
  const chefs = data?.chefs ?? [];

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10">
        <div className="mb-8">
          <h1 className="text-[28px] font-bold text-[#1A1A1A] tracking-tight">Expert chefs</h1>
          <p className="text-[13px] text-[#AAA] mt-0.5">
            {loading ? "Loading..." : `${chefs.length} chefs on Tastio`}
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-100 text-red-500 text-sm rounded-xl px-4 py-3 mb-6">
            Failed to load chefs. Make sure the backend is running.
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="card animate-pulse p-5 space-y-3">
                <div className="w-14 h-14 rounded-full bg-[#F0ECEB] mx-auto" />
                <div className="h-3 bg-[#F0ECEB] rounded-lg w-3/4 mx-auto" />
                <div className="h-2.5 bg-[#F0ECEB] rounded-lg w-1/2 mx-auto" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {chefs.map((chef: any, i: number) => (
              <ChefCard key={chef._id} chef={{ ...chef, id: chef._id }} index={i} size="lg" />
            ))}
          </div>
        )}

        {!loading && chefs.length === 0 && !error && (
          <div className="text-center py-20">
            <p className="text-5xl mb-4">👨‍🍳</p>
            <p className="text-[#AAA] text-sm">No chefs found.</p>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}
