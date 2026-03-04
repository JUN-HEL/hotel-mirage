import { NavLink, Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { siteConfig } from "../data/siteConfig";

const nav = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/stay", label: "Stay" },
    { to: "/amenities", label: "Amenities" },
    { to: "/gallery", label: "Gallery" },
    { to: "/reviews", label: "Reviews" },
    { to: "/contact", label: "Contact" },
];

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { pathname } = useLocation();

    useEffect(() => {
        setOpen(false);
    }, [pathname]);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 10);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const waText = encodeURIComponent(
        `Hi! I’d like to check availability at ${siteConfig.name}. Dates: ____ to ____ , Guests: ____`
    );
    const waLink = `https://wa.me/${siteConfig.whatsapp}?text=${waText}`;

    return (
        <header
            className={[
                "fixed top-0 left-0 right-0 z-50 border-b transition",
                scrolled
                    ? "bg-zinc-950/80 backdrop-blur border-white/10"
                    : "bg-zinc-950/30 border-transparent",
            ].join(" ")}
        >
            <div className="mx-auto max-w-6xl px-4">
                <div className="h-16 flex items-center justify-between gap-3">
                    {/* Brand */}
                    <Link to="/" className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-teal-300 to-sky-300 grid place-items-center text-zinc-950 font-black">
                            MM
                        </div>
                        <div className="leading-tight">
                            <div className="font-extrabold tracking-tight">
                                {siteConfig.name}
                            </div>
                            <div className="text-xs text-zinc-300">
                                {siteConfig.locationShort}
                            </div>
                        </div>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden lg:flex items-center gap-1">
                        {nav.map((n) => (
                            <NavLink
                                key={n.to}
                                to={n.to}
                                className={({ isActive }) =>
                                    [
                                        "px-3 py-2 rounded-xl text-sm font-semibold transition",
                                        isActive
                                            ? "bg-white/10 text-white"
                                            : "text-zinc-300 hover:text-white hover:bg-white/5",
                                    ].join(" ")
                                }
                            >
                                {n.label}
                            </NavLink>
                        ))}
                    </nav>

                    {/* Desktop CTA */}
                    <div className="hidden lg:flex items-center gap-2">
                        <a
                            href={waLink}
                            target="_blank"
                            rel="noreferrer"
                            className="px-4 py-2 rounded-xl font-bold bg-gradient-to-r from-teal-300 to-sky-300 text-zinc-950 hover:opacity-95 transition"
                        >
                            WhatsApp Booking
                        </a>
                    </div>

                    {/* Mobile button */}
                    <button
                        onClick={() => setOpen((v) => !v)}
                        className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition"
                        aria-label="Open menu"
                    >
                        {open ? "✕" : "☰"}
                    </button>
                </div>

                {/* Mobile menu */}
                {open && (
                    <div className="lg:hidden pb-4">
                        <div className="mt-2 grid gap-1 rounded-2xl border border-white/10 bg-zinc-950/90 backdrop-blur p-2">
                            {nav.map((n) => (
                                <NavLink
                                    key={n.to}
                                    to={n.to}
                                    className={({ isActive }) =>
                                        [
                                            "px-3 py-3 rounded-xl text-sm font-bold transition",
                                            isActive
                                                ? "bg-white/10 text-white"
                                                : "text-zinc-300 hover:text-white hover:bg-white/5",
                                        ].join(" ")
                                    }
                                >
                                    {n.label}
                                </NavLink>
                            ))}

                            <a
                                href={waLink}
                                target="_blank"
                                rel="noreferrer"
                                className="mt-1 px-3 py-3 rounded-xl font-extrabold bg-gradient-to-r from-teal-300 to-sky-300 text-zinc-950 text-center"
                            >
                                WhatsApp Booking
                            </a>

                            <div className="grid grid-cols-2 gap-2 mt-1">
                                <a
                                    href={`tel:${siteConfig.phone}`}
                                    className="px-3 py-3 rounded-xl border border-white/10 bg-white/5 text-center font-bold"
                                >
                                    Call
                                </a>
                                <a
                                    href={siteConfig.maps}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="px-3 py-3 rounded-xl border border-white/10 bg-white/5 text-center font-bold"
                                >
                                    Directions
                                </a>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </header>
    );
}