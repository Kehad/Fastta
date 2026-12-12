import { RiderJob, RiderProfile } from "@rider/types";

export const initialRiderProfile: RiderProfile = {
  name: "Abdul Basit",
  phone: "+234 803 570 4179",
  vehicle: "Motorcycle",
  plateNumber: "LSD 204 AK",
  rating: 4.8,
};

export const initialRiderJobs: RiderJob[] = [
  {
    id: "rider-job-1",
    reference: "FT-1296",
    restaurant: "The Feast Restaurant",
    customerName: "Daniel A.",
    customerAddress: "Table 13, The Feast Restaurant",
    deliveryFee: 1800,
    distanceKm: 2.4,
    estimatedMinutes: 18,
    status: "available",
    items: ["Jollof rice & Chicken", "Plantain", "Bottle water"],
  },
  {
    id: "rider-job-2",
    reference: "FT-2022",
    restaurant: "The Feast Restaurant",
    customerName: "Sarah K.",
    customerAddress: "14 Adeola Odeku Street, Lagos",
    deliveryFee: 2200,
    distanceKm: 3.1,
    estimatedMinutes: 24,
    status: "available",
    items: ["Semovita", "Egusi soup", "Beef"],
  },
];
