"use client";
import { Button } from "@/components/ui/button";
import { useProductFilter } from "../../hooks/use-product-filter";
import { cn } from "@/lib/utils";
export const ProductSort = () => {
  const [filters, setFilters] = useProductFilter();
  return (
    <div className=" flex items-center gap-2">
      <Button
        size={"sm"}
        className={cn(
          "rounded-full transition-colors",
          filters.sort === "curated"
            ? "bg-black text-white hover:bg-black"
            : "bg-transparent border-transparent hover:bg-pink-200 hover:border-black"
        )}
        variant={"secondary"}
        onClick={() => setFilters({ ...filters, sort: "curated" })}
      >
        Curated
      </Button>
      <Button
        size={"sm"}
        className={cn(
          "rounded-full transition-colors",
          filters.sort === "trending"
            ? "bg-black text-white hover:bg-black"
            : "bg-transparent border-transparent hover:bg-pink-200 hover:border-black"
        )}
        variant={"secondary"}
        onClick={() => setFilters({ ...filters, sort: "trending" })}
      >
        Trending
      </Button>
      <Button
        size={"sm"}
        className={cn(
          "rounded-full transition-colors",
          filters.sort === "hot_and_new"
            ? "bg-black text-white hover:bg-black"
            : "bg-transparent border-transparent hover:bg-pink-200 hover:border-black"
        )}
        variant={"secondary"}
        onClick={() => setFilters({ ...filters, sort: "hot_and_new" })}
      >
        Hot and New
      </Button>
    </div>
  );
};
