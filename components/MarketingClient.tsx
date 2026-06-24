"use client";

import { useState } from "react";

const marketingData = [
  {
    id: "promotions",
    title: "Promotions",
    description: "Drive sales with targeted promotional offers.",
    subItems: [
      "Create Promotions",
      "Scheduled Promotions",
      "Limited-Time Offers",
      "Seasonal Campaigns",
    ],
  },
  {
    id: "coupons",
    title: "Coupon Codes",
    description: "Manage discount codes for your customers.",
    subItems: [
      "Create Coupon Codes",
      "Percentage Discounts",
      "Fixed Amount Discounts",
      "Coupon Usage Limits",
      "Coupon Expiry Dates",
    ],
  },
  {
    id: "loyalty",
    title: "Loyalty Programs",
    description: "Reward loyal customers and increase retention.",
    subItems: [
      "Customer Points System",
      "Reward Redemption",
      "Loyalty Tiers",
      "Repeat Customer Rewards",
    ],
  },
  {
    id: "broadcasts",
    title: "Customer Broadcasts",
    description: "Send direct messages and updates to your audience.",
    subItems: [
      "Send Announcements",
      "New Menu Notifications",
      "Promotion Broadcasts",
      "Bulk Customer Messaging",
      "Customer Segmentation",
    ],
  },
  {
    id: "reviews",
    title: "Review Requests",
    description: "Automate feedback collection after orders.",
    subItems: [
      "Automated Review Requests",
      "Post-Order Feedback Collection",
      "Customer Ratings",
      "Review Analytics",
      "Public Review Links",
    ],
  },
];

export default function MarketingClient() {
  const [toggles, setToggles] = useState<Record<string, boolean>>({
    promotions: true,
    coupons: true,
    loyalty: false,
    broadcasts: false,
    reviews: true,
  });

  const toggleFeature = (id: string) => {
    setToggles((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="flex flex-col h-full p-6 bg-white overflow-y-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Marketing</h1>
        <p className="text-sm text-gray-500 mt-1">Boost sales, manage loyalty, and broadcast to your customers.</p>
      </div>

      <div className="flex flex-col gap-6 max-w-4xl pb-12">
        {marketingData.map((category) => {
          const isEnabled = toggles[category.id];

          return (
            <div 
              key={category.id} 
              className={`border rounded-xl transition-all duration-200 ${isEnabled ? 'border-[var(--color-brand)] shadow-sm' : 'border-gray-200 opacity-70'}`}
            >
              {/* Header */}
              <div className="p-5 flex items-center justify-between border-b border-gray-100 bg-gray-50/50 rounded-t-xl">
                <div>
                  <h2 className={`text-lg font-bold ${isEnabled ? 'text-[var(--color-brand)]' : 'text-gray-700'}`}>
                    {category.title}
                  </h2>
                  <p className="text-sm text-gray-500 mt-0.5">{category.description}</p>
                </div>
                
                {/* Toggle Switch */}
                <button
                  onClick={() => toggleFeature(category.id)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${isEnabled ? 'bg-[var(--color-brand)]' : 'bg-gray-300'}`}
                  role="switch"
                  aria-checked={isEnabled}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isEnabled ? 'translate-x-6' : 'translate-x-1'}`}
                  />
                </button>
              </div>

              {/* Body */}
              <div className="p-5">
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-3 gap-x-6">
                  {category.subItems.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3 group cursor-pointer">
                      <div className={`w-1.5 h-1.5 rounded-full ${isEnabled ? 'bg-[var(--color-brand)] opacity-60' : 'bg-gray-300'}`} />
                      <span className={`text-sm font-medium transition-colors ${isEnabled ? 'text-gray-700 group-hover:text-[var(--color-brand)]' : 'text-gray-400'}`}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
                
                {isEnabled && (
                  <div className="mt-6 pt-4 border-t border-gray-100 flex justify-end">
                    <button className="text-sm font-semibold text-[var(--color-brand)] hover:text-orange-700 transition-colors">
                      Manage {category.title} &rarr;
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
