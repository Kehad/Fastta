"use client";

import React, { useState } from "react";
import { ChevronDown, Utensils } from "lucide-react";
import { TrendChartCard } from "../components/TrendChartCard";

type PeriodOption = "Today" | "This week" | "This month";
type RangeOption = "Past month" | "Past 3 months" | "Past year";

interface MetricCard {
  id: string;
  label: string;
  value: string;
  trend: string;
  defaultPeriod: PeriodOption;
}

const METRICS: MetricCard[] = [
  {
    id: "revenue",
    label: "Revenue",
    value: "₦124,000",
    trend: "-5.2%",
    defaultPeriod: "Today",
  },
  {
    id: "orders",
    label: "Total orders",
    value: "420",
    trend: "+12.4%",
    defaultPeriod: "Today",
  },
  {
    id: "delivery",
    label: "Order delivery time",
    value: "14mins",
    trend: "-3.9%",
    defaultPeriod: "Today",
  },
  {
    id: "aov",
    label: "Average order value",
    value: "₦4,200",
    trend: "+12.4%",
    defaultPeriod: "Today",
  },
  {
    id: "completion",
    label: "Order Completion rate",
    value: "96.0%",
    trend: "+12.4%",
    defaultPeriod: "Today",
  },
];

const X_TICKS = [2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30];

const REVENUE_POINTS = [
  [0, 122],
  [25, 92],
  [52, 74],
  [78, 92],
  [105, 72],
  [132, 71],
  [158, 67],
  [185, 58],
  [212, 65],
  [238, 56],
  [265, 65],
  [292, 44],
  [318, 60],
  [345, 55],
  [372, 54],
  [398, 36],
  [425, 36],
  [452, 45],
  [478, 34],
  [505, 42],
  [532, 22],
  [558, 39],
  [585, 22],
  [600, 34],
];

const SALES_POINTS = [
  [0, 120],
  [25, 86],
  [52, 66],
  [78, 79],
  [105, 64],
  [132, 64],
  [158, 61],
  [185, 50],
  [212, 63],
  [238, 52],
  [265, 52],
  [292, 34],
  [318, 49],
  [345, 48],
  [372, 49],
  [398, 32],
  [425, 32],
  [452, 43],
  [478, 19],
  [505, 29],
  [532, 15],
  [558, 33],
  [585, 16],
  [600, 27],
];

const BREAKDOWN_LEGEND = [
  { label: "Rice & Mains", color: "#0084FF" },
  { label: "Sides", color: "#C26D00" },
  { label: "Swallow", color: "#E61E7A" },
  { label: "Drinks", color: "#F8DEC8" },
  { label: "Pastries", color: "#1B2559" },
  { label: "Grills", color: "#B8C7FF" },
];

const INSIGHTS = [
  {
    id: "rev",
    iconBg: "bg-[#E6F7EE]",
    iconColor: "text-[#16A36A]",
    content: (
      <>
        <span className="font-semibold text-[#111827]">
          Your revenue increased
        </span>{" "}
        by 12.5% compared to the previous period.
      </>
    ),
  },
  {
    id: "item",
    iconBg: "bg-[#FEF3E2]",
    iconColor: "text-[#F59E0B]",
    content: (
      <>
        <span className="font-semibold text-[#111827]">Jollof Rice</span>{" "}
        generated 32% of your total menu revenue.
      </>
    ),
  },
  {
    id: "peak",
    iconBg: "bg-[#E8EDFF]",
    iconColor: "text-[#4F6EF7]",
    content: (
      <>
        <span className="font-semibold text-[#111827]">12 PM -2 Pm</span> is
        your business ordering period.
      </>
    ),
  },
];

function buildAreaPath(points: number[][], height: number): string {
  const line = points
    .map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x} ${y}`)
    .join(" ");
  const lastX = points[points.length - 1][0];
  return `${line} L ${lastX} ${height} L 0 ${height} Z`;
}

function buildLinePath(points: number[][]): string {
  return points
    .map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x} ${y}`)
    .join(" ");
}

export default function ManagerSalesPage(): React.ReactElement {
  const [periods, setPeriods] = useState<Record<string, PeriodOption>>({
    revenue: "Today",
    orders: "Today",
    delivery: "Today",
    aov: "Today",
    completion: "Today",
  });
  const [revenueRange, setRevenueRange] = useState<RangeOption>("Past month");
  const [salesRange, setSalesRange] = useState<RangeOption>("Past month");

  const cyclePeriod = (id: string): void => {
    const order: PeriodOption[] = ["Today", "This week", "This month"];
    setPeriods((prev) => {
      const next = order[(order.indexOf(prev[id]) + 1) % order.length];
      return { ...prev, [id]: next };
    });
  };

  const cycleRange = (current: RangeOption): RangeOption => {
    const order: RangeOption[] = ["Past month", "Past 3 months", "Past year"];
    return order[(order.indexOf(current) + 1) % order.length];
  };

  const revActive = REVENUE_POINTS[15];
  const salesActive = SALES_POINTS[11];

  return (
    <div className="space-y-4 bg-[#FAFAFB] p-1 text-[#111827]">
      {/* Row 1: 5 KPI Cards */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
        {METRICS.map((metric) => {
          const isNegative = metric.trend.startsWith("-");
          return (
            <div
              key={metric.id}
              className="flex min-h-[124px] flex-col justify-between rounded-xl border border-[#ECEFF3] bg-white p-4"
            >
              <div className="flex items-start justify-between">
                <div className="grid h-9 w-9 place-items-center rounded-lg bg-[#EAF4FF] text-[#0084FF]">
                  <Utensils className="h-4 w-4" />
                </div>
                <span
                  className={`rounded-md px-2 py-0.5 text-[14px] font-semibold ${
                    isNegative
                      ? "bg-[#FDECEC] text-[#EF4444]"
                      : "bg-[#E6F7EE] text-[#16A36A]"
                  }`}
                >
                  {metric.trend}
                </span>
              </div>

              <div className="mt-4">
                <p className="text-[14px] font-medium text-[#374151]">
                  {metric.label}
                </p>
                <div className="mt-1 flex items-baseline justify-between gap-2">
                  <p className="text-[24px] font-bold tracking-tight text-[#111827]">
                    {metric.value}
                  </p>
                  <button
                    type="button"
                    onClick={() => cyclePeriod(metric.id)}
                    className="inline-flex items-center gap-1 text-[13px] font-medium text-[#6B7280] hover:text-[#111827]"
                  >
                    <span>{periods[metric.id]}</span>
                    <ChevronDown className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Row 2: Revenue & Sales Area Charts */}
      <div className="grid gap-3.5 lg:grid-cols-2">
        <TrendChartCard
          title="Revenue"
          subtitle="Amount generated over the past 30 days."
          range={revenueRange}
          onRangeClick={() => setRevenueRange((r) => cycleRange(r))}
          yTicks={["1,5M", "1M", "500k", "0"]}
          xTicks={X_TICKS}
          points={REVENUE_POINTS}
          activePoint={revActive}
          tooltipValue="₦1,232,000"
          yAxisWidth="34px"
        />

        <TrendChartCard
          title="Sales"
          subtitle="Orders made in the past 30 days"
          range={salesRange}
          onRangeClick={() => setSalesRange((r) => cycleRange(r))}
          yTicks={["10k", "5k", "2.5k", "0"]}
          xTicks={X_TICKS}
          points={SALES_POINTS}
          activePoint={salesActive}
          tooltipValue="3642"
          yAxisWidth="28px"
        />
      </div>

      {/* Row 3: Sales Breakdown, Revenue (empty card), Insights */}
      <div className="grid gap-3.5 lg:grid-cols-[400px_minmax(0,1fr)_400px]">
        {/* Sales Breakdown Donut */}
        <section className="rounded-xl border border-[#ECEFF3] bg-white p-4">
          <h2 className="text-[13px] font-bold text-[#111827]">
            Sales Breakdown
          </h2>
          <p className="mt-0.5 text-[11px] text-[#6B7280]">
            Amount generated over the past 30 days.
          </p>

          <div className="mt-5 flex items-center gap-6">
            <div className="relative h-32 w-32 shrink-0">
              <svg
                viewBox="0 0 120 120"
                className="h-full w-full -rotate-90"
                aria-label="Sales breakdown donut"
              >
                <circle
                  cx="60"
                  cy="60"
                  r="46"
                  fill="none"
                  stroke="#0084FF"
                  strokeWidth="18"
                  strokeDasharray="72 289"
                  strokeDashoffset="0"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="46"
                  fill="none"
                  stroke="#C26D00"
                  strokeWidth="18"
                  strokeDasharray="46 289"
                  strokeDashoffset="-72"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="46"
                  fill="none"
                  stroke="#E61E7A"
                  strokeWidth="18"
                  strokeDasharray="44 289"
                  strokeDashoffset="-118"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="46"
                  fill="none"
                  stroke="#1B2559"
                  strokeWidth="18"
                  strokeDasharray="58 289"
                  strokeDashoffset="-162"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="46"
                  fill="none"
                  stroke="#B8C7FF"
                  strokeWidth="18"
                  strokeDasharray="62 289"
                  strokeDashoffset="-220"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="46"
                  fill="none"
                  stroke="#F8DEC8"
                  strokeWidth="18"
                  strokeDasharray="7 289"
                  strokeDashoffset="-282"
                />
              </svg>
              <div className="pointer-events-none absolute inset-0 grid place-items-center">
                <span className="text-[20px] font-extrabold text-[#111827]">
                  ₦124k
                </span>
              </div>
            </div>

            <ul className="space-y-1.5 text-[11px] text-[#4B5563]">
              {BREAKDOWN_LEGEND.map((entry) => (
                <li key={entry.label} className="flex items-center gap-2">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: entry.color }}
                  />
                  <span>{entry.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Revenue (blank card matching screenshot) */}
        <section className="min-h-[210px] rounded-xl border border-[#ECEFF3] bg-white p-4">
          <h2 className="text-[13px] font-bold text-[#111827]">Revenue</h2>
          <p className="mt-0.5 text-[11px] text-[#6B7280]">
            Amount generated over the past 30 days.
          </p>
        </section>

        {/* Insights */}
        <section className="rounded-xl border border-[#ECEFF3] bg-white p-4">
          <h2 className="text-[13px] font-bold text-[#111827]">Insights</h2>
          <div className="mt-4 space-y-3.5">
            {INSIGHTS.map((insight) => (
              <div key={insight.id} className="flex items-start gap-3">
                <div
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${insight.iconBg} ${insight.iconColor}`}
                >
                  <Utensils className="h-4 w-4" />
                </div>
                <p className="text-[11.5px] leading-4 text-[#4B5563]">
                  {insight.content}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
