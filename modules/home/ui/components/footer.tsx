import Link from "next/link";

export const Footer = () => {
  return (
    <footer className="flex flex-wrap border-t justify-between items-center gap-4 font-medium p-6">
      <p className="text-muted-foreground">
        &copy; {new Date().getFullYear()} funroad, Inc.
      </p>
      <nav className="flex gap-4 text-muted-foreground">
        <Link href="/about">About</Link>
        <Link href="/features">Features</Link>
        <Link href="/pricing">Pricing</Link>
        <Link href="/contact">Contact</Link>
      </nav>
    </footer>
  );
};
