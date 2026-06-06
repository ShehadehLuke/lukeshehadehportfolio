"use client";

import Link from 'next/link'
import { usePathname } from 'next/navigation';

const navItems = [
    {
        name: "Overview",
        href: "/"
    },
    /*{
        name: "Experience",
        href: "/experience"
    },
    {
        name: "Projects",
        href: "/projects"
    },
    {
        name: "Skills",
        href: "/skills"
    },*/
    {
        name: "Contact",
        href: "/contact"
    }
]

export default function NavBar() {
    const pathname = usePathname();
    return (
        <nav className="shadow-md py-6 px-12 shadow-slate-50">
            <div className="flex flex-row gap-6 font-semibold">
                {navItems.map((item) => (
                    <Link key={item.name} className={`${pathname===item.href ? "text-accent" : "text-secondary-text"} transition-colors hover:text-accent`} href={item.href}>{item.name}</Link>
                ))}
            </div>
        </nav>
    )
}