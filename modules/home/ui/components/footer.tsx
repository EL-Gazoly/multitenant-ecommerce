import Link from "next/link";

const links = [
  { href: "/guide", label: "How it works" },
  { href: "/about", label: "About" },
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
];

export const Footer = () => {
  return (
    <footer className="flex flex-wrap border-t border-black justify-between items-center gap-4 font-medium px-6 py-8 bg-black text-white">
      <p>
        &copy; {new Date().getFullYear()} funroad, Inc.
      </p>
      <nav className="flex gap-6">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="hover:text-pink-400 hover:underline underline-offset-4 transition-colors"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </footer>
  );
};
