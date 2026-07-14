import Link from "next/link";
import Image from "next/image";
import { Star, Clock, MapPin } from "lucide-react";
import { clsx } from "clsx";
import type { Restaurant } from "@/types";

interface Props { restaurant: Restaurant & { imageUrl?: string } }

const STATUS_MAP = {
  open:   { label: "Open",   className: "tag-open" },
  busy:   { label: "Busy",   className: "tag-busy" },
  closed: { label: "Closed", className: "tag-closed" },
};

const BG_MAP: Record<string, string> = {
  Italian:   "from-[#FFF0EB] to-[#FFF8F5]",
  Japanese:  "from-[#EBF5FF] to-[#F5FAFF]",
  American:  "from-[#EDEFFF] to-[#F5F7FF]",
  Indian:    "from-[#FFF8EB] to-[#FFFDF5]",
  Healthy:   "from-[#EBFFF5] to-[#F5FFFB]",
  French:    "from-[#FFF8E6] to-[#FFFDF5]",
  Mexican:   "from-[#FFF3EB] to-[#FFF9F5]",
  Fusion:    "from-[#F5EBFF] to-[#FAF5FF]",
  Chinese:   "from-[#FFEBEB] to-[#FFF5F5]",
  Steakhouse:"from-[#F5EBEB] to-[#FFF0F0]",
};

export function RestaurantCard({ restaurant }: Props) {
  const status = STATUS_MAP[restaurant.status] ?? STATUS_MAP.open;
  const bg = BG_MAP[restaurant.cuisine] ?? "from-brand-50 to-white";

  return (
    <Link href={`/restaurants/${restaurant.id}`}>
      <div className="card cursor-pointer group overflow-hidden">
        {/* Thumbnail */}
        <div className={clsx("h-40 relative overflow-hidden", !restaurant.imageUrl && `bg-gradient-to-br ${bg} flex items-center justify-center`)}>
          {restaurant.imageUrl ? (
            <Image
              src={restaurant.imageUrl}
              alt={restaurant.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              sizes="(max-width: 768px) 50vw, 25vw"
            />
          ) : (
            <span className="text-[56px] group-hover:scale-110 transition-transform duration-300 drop-shadow-sm">
              {restaurant.emoji ?? "🍽"}
            </span>
          )}
          <span className={clsx("absolute top-3 right-3 z-10", status.className)}>
            {status.label}
          </span>
          {restaurant.reviewCount > 300 && (
            <span className="absolute top-3 left-3 z-10 bg-brand text-white text-[9px] font-bold px-2 py-0.5 rounded-full tracking-wide">
              POPULAR
            </span>
          )}
          {/* Dark overlay on hover */}
          {restaurant.imageUrl && (
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300" />
          )}
        </div>

        {/* Info */}
        <div className="p-4">
          <h3 className="font-semibold text-[14px] text-[#1A1A1A] mb-1 truncate">
            {restaurant.name}
          </h3>
          <div className="flex items-center gap-2 text-[11px] text-[#999] mb-2">
            <span className="flex items-center gap-0.5 text-amber-500 font-semibold">
              <Star size={10} fill="currentColor" />
              {restaurant.rating}
            </span>
            <span className="text-[#DDD]">·</span>
            <span>{restaurant.reviewCount} reviews</span>
          </div>
          <div className="flex items-center justify-between text-[11px] text-[#BBB]">
            <span className="flex items-center gap-1">
              <MapPin size={10} className="text-[#CCC]" />
              {restaurant.distance ?? restaurant.address?.split(",")[0]}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={10} className="text-[#CCC]" />
              {restaurant.deliveryTime ?? "—"}
            </span>
          </div>
          <div className="mt-3 pt-3 border-t border-[#F5F0EE] flex items-center justify-between">
            <span className="text-[11px] text-[#AAA]">{restaurant.cuisine}</span>
            <span className="text-[12px] font-semibold text-brand">{restaurant.priceRange}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
