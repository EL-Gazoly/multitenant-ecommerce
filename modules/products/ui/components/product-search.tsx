"use client";
import { Input } from "@/components/ui/input";
import { SearchIcon } from "lucide-react";
import { useSearchInput } from "../../hooks/use-search-input";

/** Search box bound to the `search` URL param, debounced. */
export const ProductSearch = () => {
  const [value, setValue] = useSearchInput();

  return (
    <div className="relative w-full max-w-sm">
      <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-neutral-500" />
      <Input
        placeholder="Search products"
        className="pl-8"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
    </div>
  );
};
