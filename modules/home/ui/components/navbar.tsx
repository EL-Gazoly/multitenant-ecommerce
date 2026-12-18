"use client";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Poppins } from "next/font/google";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NavbarSidebar } from "./navbar-sidebar";
import { LogoutButton } from "@/modules/auth/ui/components/logout-button";
import { MenuIcon } from "lucide-react";
import { useTRPC } from "@/trpc/cliient";
import { useQuery } from "@tanstack/react-query";
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["700"],
});
interface NavbarItemProps {
  href: string;
  children: React.ReactNode;
  isActive?: boolean;
}
const NavbarItem = ({ href, children, isActive }: NavbarItemProps) => {
  return (
    <Button
      asChild
      variant="outline"
      className={cn(
        "bg-transparent hover:bg-transparent rounded-full border-transparent  hover:border-primary px-3.5 text-lg",
        isActive && "bg-black text-white hover:bg-black  hover:text-white"
      )}
    >
      <Link href={href}>{children}</Link>
    </Button>
  );
};
const navbarItems = [
  {
    href: "/",
    children: "Home",
  },
  {
    href: "/guide",
    children: "How it works",
  },
  {
    href: "/about",
    children: "About",
  },
  {
    href: "/features",
    children: "Features",
  },
  {
    href: "/pricing",
    children: "Pricing",
  },
  {
    href: "/contact",
    children: "Contact",
  },
];
export const Navbar = () => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const trpc = useTRPC();
  const session = useQuery(trpc.auth.session.queryOptions());
  return (
    <nav className="sticky top-0 z-40 h-20 px-4 lg:px-0 flex border-b justify-between bg-white font-medium">
      <Link href={"/"} className="pl-6 flex items-center gap-2" aria-label="funroad home">
        <Image src="/logo.svg" alt="" width={40} height={40} unoptimized priority />
        <span className={cn(" text-5xl font-bold", poppins.className)}>
          funroad
        </span>
      </Link>
      <NavbarSidebar items={navbarItems} open={open} onOpenChange={setOpen} />
      <div className=" items-center gap-4 hidden lg:flex">
        {navbarItems.map((item) => (
          <NavbarItem
            key={item.href}
            href={item.href}
            isActive={pathname === item.href}
          >
            {item.children}
          </NavbarItem>
        ))}
      </div>
      {session.data?.user ? (
        <div className=" hidden lg:flex">
          <LogoutButton className="border-l border-t-0 border-b-0 border-r-0 px-8 h-full rounded-none bg-white hover:bg-pink-400 transition-colors text-lg" />
          <Button
            asChild
            variant={"secondary"}
            className=" border-l border-t-0 border-b-0 border-r-0 px-12 h-full rounded-none bg-black text-white hover:bg-pink-400 hover:text-black transition-colors text-lg"
          >
            <Link href={"/admin"}>Dashboard</Link>
          </Button>
        </div>
      ) : (
        <div className=" hidden lg:flex">
          <Button
            asChild
            variant={"secondary"}
            className=" border-l border-t-0 border-b-0 border-r-0 px-12 h-full rounded-none bg-white hover:bg-pink-400 transition-colors text-lg"
          >
            <Link prefetch href={"/sign-in"}>
              Log in
            </Link>
          </Button>

          <Button
            asChild
            variant={"secondary"}
            className=" border-l border-t-0 border-b-0 border-r-0 px-12 h-full rounded-none bg-black text-white hover:bg-pink-400 hover:text-black transition-colors text-lg"
          >
            <Link prefetch href={"/sign-up"}>
              Start selling
            </Link>
          </Button>
        </div>
      )}
      <div className=" flex lg:hidden items-center justify-center">
        <Button
          variant={"ghost"}
          className=" size-12 border-transparent"
          onClick={() => setOpen(!open)}
        >
          <MenuIcon />
        </Button>
      </div>
    </nav>
  );
};
