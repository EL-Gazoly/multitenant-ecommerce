import { useEffect, useState } from "react";
import { useProductFilter } from "./use-product-filter";

/**
 * Text state for a search box bound to the `search` URL param.
 * Typing is debounced into the URL, and URL changes made elsewhere
 * (e.g. clicking a category drops the param) are reflected back in the box.
 */
export const useSearchInput = () => {
  const [filters, setFilters] = useProductFilter();
  const [value, setValue] = useState(filters.search);
  // The last value this box wrote to the URL, to tell our own updates from outside ones.
  const [pushed, setPushed] = useState(filters.search);
  const [seenUrlValue, setSeenUrlValue] = useState(filters.search);

  // Adjust state during render when the URL changed from somewhere else.
  if (filters.search !== seenUrlValue) {
    setSeenUrlValue(filters.search);
    if (filters.search !== pushed) {
      setPushed(filters.search);
      setValue(filters.search);
    }
  }

  useEffect(() => {
    const timeout = setTimeout(() => {
      const next = value.trim();
      if (next === pushed) return;
      setPushed(next);
      setFilters({ search: next });
    }, 400);
    return () => clearTimeout(timeout);
  }, [value, pushed, setFilters]);

  return [value, setValue] as const;
};
