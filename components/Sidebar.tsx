"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "works" },
  { href: "/about", label: "about" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <nav className="w-32 shrink-0">
      <ul className="flex flex-col gap-2">
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              className={
                pathname === href
                  ? "text-accent transition-colors duration-300"
                  : ""
              }
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
