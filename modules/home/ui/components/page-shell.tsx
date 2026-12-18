import Link from "next/link";
import { Button } from "@/components/ui/button";

interface PageShellProps {
  title: string;
  intro: string;
  children?: React.ReactNode;
}

export const PageShell = ({ title, intro, children }: PageShellProps) => (
  <div className="max-w-(--breakpoint-xl) mx-auto px-4 lg:px-12 py-12 flex flex-col gap-10">
    <header className="flex flex-col gap-3 max-w-2xl">
      <h1 className="text-4xl lg:text-5xl font-medium">{title}</h1>
      <p className="text-lg text-muted-foreground">{intro}</p>
    </header>
    {children}
  </div>
);

export const Card = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <div className="border rounded-md bg-white p-6 flex flex-col gap-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
    <h2 className="text-xl font-medium">{title}</h2>
    <div className="text-muted-foreground">{children}</div>
  </div>
);

export const CardGrid = ({ children }: { children: React.ReactNode }) => (
  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{children}</div>
);

export const CtaButton = ({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) => (
  <Button
    asChild
    size="lg"
    className="w-fit bg-black text-white hover:bg-pink-400 hover:text-primary"
  >
    <Link href={href}>{children}</Link>
  </Button>
);
