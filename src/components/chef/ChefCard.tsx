import Link from "next/link";
import Image from "next/image";
import { Star, Award } from "lucide-react";
import type { Chef } from "@/types";

const AVATAR_COLORS = [
  { bg: "bg-[#FFF0E8]", text: "text-[#C43A00]", border: "border-[#FFD4BA]", ring: "ring-[#FFDCC8]" },
  { bg: "bg-[#E6F7F0]", text: "text-[#006B44]", border: "border-[#A8E2CC]", ring: "ring-[#C0EDD8]" },
  { bg: "bg-[#EDF0FF]", text: "text-[#3348CC]", border: "border-[#B8C4FF]", ring: "ring-[#D0D8FF]" },
  { bg: "bg-[#FFF8E6]", text: "text-[#B87200]", border: "border-[#F5DFA0]", ring: "ring-[#FAEEC0]" },
  { bg: "bg-[#F3E8FF]", text: "text-[#7030C0]", border: "border-[#D4AEFF]", ring: "ring-[#E8D0FF]" },
  { bg: "bg-[#FFE8F2]", text: "text-[#C02860]", border: "border-[#FFB0D0]", ring: "ring-[#FFD0E4]" },
];

interface Props {
  chef: Chef & { imageUrl?: string };
  index?: number;
  size?: "sm" | "lg";
}

export function ChefCard({ chef, index = 0, size = "sm" }: Props) {
  const color = AVATAR_COLORS[index % AVATAR_COLORS.length];
  const avatarWH = size === "lg" ? "w-16 h-16" : "w-14 h-14";

  return (
    <Link href={`/chefs/${chef.id}`}>
      <div className="card p-4 text-center cursor-pointer group">
        <div className="relative inline-block mb-3">
          {chef.imageUrl ? (
            <div className={`${avatarWH} rounded-full mx-auto overflow-hidden border-2 ${color.border} group-hover:scale-105 group-hover:ring-4 ${color.ring} transition-all duration-200`}>
              <Image
                src={chef.imageUrl}
                alt={chef.name}
                width={64}
                height={64}
                className="object-cover w-full h-full"
              />
            </div>
          ) : (
            <div
              className={`${avatarWH} rounded-full mx-auto flex items-center justify-center font-bold border-2 text-base ${color.bg} ${color.text} ${color.border} group-hover:scale-105 group-hover:ring-4 ${color.ring} transition-all duration-200`}
            >
              {chef.initials ?? chef.name?.slice(0, 2).toUpperCase()}
            </div>
          )}
          {chef.rating >= 4.8 && (
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-amber-400 rounded-full flex items-center justify-center shadow-sm">
              <Award size={10} className="text-white" />
            </div>
          )}
        </div>
        <p className="text-[13px] font-semibold text-[#1A1A1A] truncate">{chef.name}</p>
        <p className="text-[11px] text-[#AAA] mt-0.5 truncate">{chef.specialty}</p>
        <div className="mt-2 flex items-center justify-center gap-1 text-[11px]">
          <Star size={10} fill="currentColor" className="text-amber-400" />
          <span className="font-semibold text-amber-500">{chef.rating}</span>
          <span className="text-[#CCC]">· {chef.reviewCount}</span>
        </div>
      </div>
    </Link>
  );
}
