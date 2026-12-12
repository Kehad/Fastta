import { Search, SlidersHorizontal } from "lucide-react";
import React from "react";
import { useWaiter } from "@waiter/context/WaiterContext";

type HeaderProps = {
  query: string;
  setQuery: (text: string) => void;
  placeholder?: string;
  filterLabel?: string;
};

const Header: React.FC<HeaderProps> = ({
  query,
  setQuery,
  placeholder = "Search order, table...",
  filterLabel = "Filter orders",
}) => {
  const { profile } = useWaiter();
  return (
    <div>
      <div className="mb-3 flex items-center gap-2">
        <label className="flex h-10 flex-1 items-center gap-2 rounded-lg border border-brand-border/60 bg-surface px-3 text-ink-muted">
          <Search className="h-4 w-4" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={placeholder}
            className="min-w-0 flex-1 bg-transparent text-xs text-ink outline-none placeholder:text-ink-muted"
          />
        </label>
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f7eee7] text-[#c55a55]"
        >
          <span className="sr-only">{filterLabel}</span>
          <SlidersHorizontal className="h-4 w-4" />
        </button>
        <button
          type="button"
          className="h-10 w-10 overflow-hidden rounded-full bg-[#111827] text-[10px] font-bold text-white"
        >
          {profile.initials}
        </button>
      </div>
    </div>
  );
};

export default Header;
