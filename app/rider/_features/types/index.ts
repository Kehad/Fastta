export type RiderJobStatus = "available" | "accepted" | "picked-up" | "delivered";

export interface RiderJob {
  id: string;
  reference: string;
  restaurant: string;
  customerName: string;
  customerAddress: string;
  deliveryFee: number;
  distanceKm: number;
  estimatedMinutes: number;
  status: RiderJobStatus;
  items: string[];
}

export interface RiderProfile {
  name: string;
  phone: string;
  vehicle: string;
  plateNumber: string;
  rating: number;
}
