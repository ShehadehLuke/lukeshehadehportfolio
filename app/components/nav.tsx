"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
    {
        name: "Overview",
        href: "/"
    },
    {
        name: "Projects",
        href: "/projects"
    },
    {
        name: "Contact",
        href: "/contact"
    }
]

export default function NavBar() {
    const pathname = usePathname();
    return (
        <nav className="border-b border-borders bg-background/95 px-12 py-6 backdrop-blur-sm">
            <div className="flex flex-row items-center justify-between font-semibold">
                <div className="flex flex-row gap-6">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            className={`${pathname === item.href ? "text-accent" : "text-primary-text"} transition-colors hover:text-accent`}
                            href={item.href}
                        >
                            {item.name}
                        </Link>
                    ))}
                </div>
            </div>
        </nav>
    )
}