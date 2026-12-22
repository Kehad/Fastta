"use client";

import { Key, ReactNode, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface Column<T> {
  header: string;
  cell: (row: T) => ReactNode;
  className?: string;
}

interface DataTableProps<T> {
  label: string;
  headerClassName?: string;
  rowClassName?: string;
  tableClassName?: string;
  showPagination?: boolean;
  rows: readonly T[];
  rowKey: (row: T) => Key;
  columns: Column<T>[];
  pageSize?: number;
  renderCard?: (row: T) => ReactNode;
}

export function DataTable<T>({
  label,
  rows,
  rowKey,
  columns,
  pageSize = 10,
  renderCard,
  showPagination = true,
  headerClassName = "border-b border-[#EAECF0] text-xs font-semibold text-[#475467]",
  rowClassName = "h-16 text-xs hover:bg-gray-50",
  tableClassName = "min-w-[650px]",
}: DataTableProps<T>) {
  const [current, setCurrent] = useState(1);
  const pages = Math.max(1, Math.ceil(rows.length / pageSize));
  const page = Math.min(current, pages);
  if (current !== page) setCurrent(page);
  const visible = rows.slice((page - 1) * pageSize, page * pageSize);
  return (
    <div className="min-w-0 overflow-hidden bg-white text-sm text-[#475467]">
      {renderCard ? (
        <ul
          aria-label={label}
          className="grid grid-cols-2 gap-4 p-4 sm:grid-cols-3 xl:grid-cols-4"
        >
          {visible.map((row) => (
            <li key={rowKey(row)}>{renderCard(row)}</li>
          ))}
        </ul>
      ) : (
        <div className="overflow-x-auto">
          <table
            aria-label={label}
            className={`w-full text-left ${tableClassName}`}
          >
            <thead className={headerClassName}>
              <tr>
                {columns.map((col) => (
                  <th
                    scope="col"
                    key={col.header}
                    className={`whitespace-nowrap pr-3 first:pl-4 py-2 ${
                      col.className ?? ""
                    }`}
                  >
                    {col.header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0F2F5]">
              {visible.map((row) => (
                <tr key={rowKey(row)} className={rowClassName}>
                  {columns.map((col) => (
                    <td
                      key={col.header}
                      className={`pr-3 first:pl-4 ${col.className ?? ""}`}
                    >
                      {col.cell(row)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {!rows.length && (
        <p role="status" className="p-8 text-center">
          No matching {label.toLowerCase()}.
        </p>
      )}
      {showPagination && rows.length > 0 && (
        <div className="flex h-10 items-center justify-between border-t border-[#F0F2F5] px-4 text-xs text-[#98A2B3]">
          <span aria-live="polite">
            Page {page} of {pages}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Previous page"
              disabled={page === 1}
              onClick={() => setCurrent(page - 1)}
              className="rounded p-2 hover:bg-gray-100 disabled:opacity-30"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              aria-label="Next page"
              disabled={page === pages}
              onClick={() => setCurrent(page + 1)}
              className="rounded p-2 hover:bg-gray-100 disabled:opacity-30"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
