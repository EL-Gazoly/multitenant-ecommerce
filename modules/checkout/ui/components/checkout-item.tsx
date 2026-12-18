import Image from "next/image";
import { coverUrl } from "@/lib/cover";
import Link from "next/link";
import { cn, formatCurrency } from "@/lib/utils";
interface CheckoutItemProps {
  id: string;
  isLast?: boolean;
  imageUrl?: string | null;
  name: string;
  price: number;
  productUrl: string;
  tenantUrl: string;
  tenantName: string;
  onRemove: () => void;
}
export const CheckoutItem = ({
  id,
  imageUrl,
  name,
  price,
  productUrl,
  tenantUrl,
  tenantName,
  onRemove,
  isLast,
}: CheckoutItemProps) => {
  return (
    <div
      className={cn(
        "grid grid-cols-[8.5rem_1fr_auto] gap-4 pr-4 border-b ",
        isLast && "border-b-0"
      )}
    >
      <div className="overflow-hidden border-r">
        <div className="relative aspect-square h-full">
          <Image
            src={imageUrl || coverUrl(name)}
            alt={name}
            fill
            className="object-cover"
          />
        </div>
      </div>
      <div className="py-4 flex flex-col justify-between">
        <div>
          <Link href={productUrl}>
            <h4 className=" font-bold underline">{name}</h4>
          </Link>
          <Link href={tenantUrl}>
            <p className=" font-medium underline">{tenantName}</p>
          </Link>
        </div>
      </div>
      <div className=" py-4 flex flex-col justify-between">
        <p className="  font-medium">{formatCurrency(price)}</p>
        <button
          className=" underline font-medium cursor-pointer"
          onClick={onRemove}
          type="button"
        >
          Remove
        </button>
      </div>
    </div>
  );
};
