"use client";

import React, { useId } from "react";
import { ChevronDown } from "lucide-react";

export type ChartPoint = number[]

export interface TrendChartCardProps {
  title: string;
  subtitle: string;
  range: string;
  onRangeClick: () => void;
  yTicks: string[];
  xTicks: number[];
  points: ChartPoint[];
  activePoint: ChartPoint;
  tooltipValue: string;
  yAxisWidth?: string;
}

function buildLinePath(points: ChartPoint[]): string {
  if (points.length === 0) return "";
  return points
    .map(([x, y], index) => `${index === 0 ? "M" : "L"} ${x} ${y}`)
    .join(" ");
}

function buildAreaPath(points: ChartPoint[], baselineY: number): string {
  if (points.length === 0) return "";
  const line = buildLinePath(points);
  const firstX = points[0][0];
  const lastX = points[points.length - 1][0];
  return `${line} L ${lastX} ${baselineY} L ${firstX} ${baselineY} Z`;
}

export function TrendChartCard({
  title,
  subtitle,
  range,
  onRangeClick,
  yTicks,
  xTicks,
  points,
  activePoint,
  tooltipValue,
  yAxisWidth = "34px",
}: TrendChartCardProps): React.ReactElement {
  // Unique ID prevents gradient collisions when rendering multiple charts on one page
  const gradientId = useId().replace(/:/g, "");

  return (
    <section className="rounded-xl border border-[#ECEFF3] bg-white p-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h2 className="text-[14px] font-bold text-[#111827]">{title}</h2>
          <p className="mt-0.5 text-[11px] text-[#6B7280]">{subtitle}</p>
        </div>
        <button
          type="button"
          onClick={onRangeClick}
          className="inline-flex items-center gap-1 text-[12px] font-medium text-[#6B7280] hover:text-[#111827]"
        >
          <span>{range}</span>
          <ChevronDown className="h-3.5 w-3.5" />
        </button>
      </div>

      <div
        style={{ gridTemplateColumns: `${yAxisWidth} 1fr` }}
        className="mt-4 grid items-stretch gap-2"
      >
        {/* Y-Axis Labels */}
        <div className="flex flex-col justify-between pb-5 text-[10px] text-[#6B7280]">
          {yTicks.map((tick) => (
            <span key={tick}>{tick}</span>
          ))}
        </div>

        {/* SVG Chart & Tooltip */}
        <div className="relative">
          <svg
            viewBox="0 0 600 140"
            className="h-[145px] w-full overflow-visible"
            preserveAspectRatio="none"
            aria-label={`${title} trend chart`}
          >
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0084FF" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#0084FF" stopOpacity="0.02" />
              </linearGradient>
            </defs>
            <line
              x1="0"
              y1="132"
              x2="600"
              y2="132"
              stroke="#E5E7EB"
              strokeWidth="1"
            />
            <path
              d={buildAreaPath(points, 132)}
              fill={`url(#${gradientId})`}
            />
            <path
              d={buildLinePath(points)}
              fill="none"
              stroke="#0084FF"
              strokeWidth="1.75"
              vectorEffect="non-scaling-stroke"
            />
            <circle
              cx={activePoint[0]}
              cy={activePoint[1]}
              r="4.5"
              fill="#0084FF"
              stroke="#FFFFFF"
              strokeWidth="2"
            />
          </svg>

          {/* Tooltip */}
          <div
            style={{
              left: `${(activePoint[0] / 600) * 100}%`,
              top: `${(activePoint[1] / 140) * 100}%`,
            }}
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-[145%]"
          >
            <div className="whitespace-nowrap rounded-md bg-[#0084FF] px-2 py-1 text-[10px] font-semibold text-white shadow-sm">
              {tooltipValue}
            </div>
            <div className="mx-auto h-0 w-0 border-x-4 border-t-4 border-x-transparent border-t-[#0084FF]" />
          </div>

          {/* X-Axis Labels */}
          <div className="mt-1.5 flex justify-between px-1 text-[10px] text-[#6B7280]">
            {xTicks.map((tick) => (
              <span key={tick}>{tick}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
