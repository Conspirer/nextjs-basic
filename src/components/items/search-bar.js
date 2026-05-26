"use client";

import { Search, X } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { clearSearchTerm, setSearchTerm } from "../../store/slices/searchSlice";

export default function SearchBar() {
  const dispatch = useAppDispatch();
  const term = useAppSelector((state) => state.search.term);

  return (
    <div className="glass-panel flex items-center gap-3 rounded-2xl px-4 py-3">
      <Search className="h-5 w-5 text-slate-500" />
      <input
        value={term}
        onChange={(event) => dispatch(setSearchTerm(event.target.value))}
        placeholder="Search by name, category, or status"
        className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
      />
      {term ? (
        <button
          type="button"
          onClick={() => dispatch(clearSearchTerm())}
          className="rounded-full p-1 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
          aria-label="Clear search"
        >
          <X className="h-4 w-4" />
        </button>
      ) : null}
    </div>
  );
}