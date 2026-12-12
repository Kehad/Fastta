import React from "react";
import { RestaurantInfo } from "@customer/types";
import { Star } from "lucide-react";

export interface RestaurantHeaderProps {
  restaurant: RestaurantInfo;
}

export function RestaurantHeader({ restaurant }: RestaurantHeaderProps): React.ReactElement {
  return (
    <div className="relative w-full h-36 rounded-2xl overflow-hidden shadow-sm">
      {/* Background Image with Dark Gradient Overlay */}
      <img
        src={restaurant.bannerImage}
        alt={restaurant.name}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/20" />

      {/* Content */}
      <div className="absolute inset-0 p-4 flex flex-col justify-end text-white">
        <h1 className="text-xl font-bold tracking-tight text-white mb-0.5">
          {restaurant.name}
        </h1>
        <div className="flex items-center gap-1.5 text-xs text-gray-200 mb-2 font-normal">
          <span>{restaurant.tags || restaurant.subtitle}</span>
          <span className="inline-flex items-center gap-0.5 text-amber-400 font-semibold text-[11px]">
            <Star className="w-3 h-3 fill-amber-400 stroke-none" />
            <span>4.8</span>
            <span className="text-gray-300 font-normal">(2k+)</span>
          </span>
        </div>

        <div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#00A86B]/20 text-[#00E599] backdrop-blur-md border border-[#00A86B]/30">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00E599] animate-pulse" />
            {restaurant.statusText}
          </span>
        </div>
      </div>
    </div>
  );
}
