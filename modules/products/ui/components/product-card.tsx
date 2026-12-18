import Link from "next/link";
import { coverUrl } from "@/lib/cover";
import Image from "next/image";
import { Media } from "@/payload-types";
import { StarIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { formatCurrency, generateTenantUrl } from "@/lib/utils";
interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  imageUrl?: Media["url"];
  tenantSlug: string;
  tenantImageUrl?: Media["url"];
  reviewRating: number;
  reviewCount: number;
}
export const ProductCard = ({
  id,
  name,
  price,
  imageUrl,
  tenantSlug,
  tenantImageUrl,
  reviewRating,
  reviewCount,
}: ProductCardProps) => {
  const router = useRouter();
  const handleUserClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    router.push(generateTenantUrl(tenantSlug));
  };
  return (
    <Link
      href={`${generateTenantUrl(tenantSlug)}/products/${id}`}
      className="group block h-full"
    >
      <div className="border rounded-md bg-white overflow-hidden h-full flex flex-col shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-all group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 group-hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] group-active:translate-x-0.5 group-active:translate-y-0.5 group-active:shadow-none">
        <div className="relative aspect-square overflow-hidden">
          <Image
            src={imageUrl || coverUrl(name, tenantSlug)}
            alt={name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div className="p-4 border-y flex flex-col gap-3 flex-1">
          <h2 className=" text-lg font-medium line-clamp-4">{name}</h2>
          <div className="flex items-center gap-2" onClick={handleUserClick}>
            {tenantImageUrl && (
              <Image
                src={tenantImageUrl}
                alt={tenantSlug}
                width={16}
                height={16}
                className=" rounded-full border shrink-0 size-[16px]"
              />
            )}
            <span className=" text-sm underline font-medium">{tenantSlug}</span>
          </div>
          {reviewCount > 0 && (
            <div className="flex items-center gap-1">
              <StarIcon className=" size-3.5 fill-black" />
              <p className=" text-sm font-medium">
                {Number(reviewRating.toFixed(1))} ({reviewCount})
              </p>
            </div>
          )}
        </div>
        <div className="p-4">
          <div className="relative px-2.5 py-1 border border-black bg-pink-400 w-fit shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] -rotate-2 transition-transform group-hover:rotate-0">
            <p className="text-sm font-semibold">{formatCurrency(price)}</p>
          </div>
        </div>
      </div>
    </Link>
  );
};

export const ProductCardSkeleton = () => {
  return (
    <div className="w-full aspect-3/4 bg-neutral-200 rounded-md border border-black/20 shadow-[3px_3px_0px_0px_rgba(0,0,0,0.15)] animate-pulse" />
  );
};
