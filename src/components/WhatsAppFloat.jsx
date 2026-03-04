import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { siteConfig } from "../data/siteConfig";
import { buildWhatsAppLink } from "../utils/links";

export default function WhatsAppFloat() {
    const [open, setOpen] = useState(false);
    const [hidden, setHidden] = useState(false);

    // Optional: hide while scrolling down, show when scrolling up
    useEffect(() => {
        let lastY = window.scrollY;

        const onScroll = () => {
            const y = window.scrollY;
            const goingDown = y > lastY;
            setHidden(goingDown && y > 120);
            lastY = y;
        };

        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // Close menu on ESC
    useEffect(() => {
        const onKey = (e) => {
            if (e.key === "Escape") setOpen(false);
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, []);

    const waLink = useMemo(() => {
        const msg =
            `Hi! I’d like to check availability at ${siteConfig.name}.\n\n` +
            `Dates: ____ to ____\nGuests: ____\nRoom preference: ____\n\n` +
            `Please share availability + tariff.`;
        return buildWhatsAppLink(msg);
    }, []);

    const actions = [
        {
            type: "a",
            href: waLink,
            label: "WhatsApp",
            icon: "💬",
            className:
                "bg-gradient-to-r from-teal-300 to-sky-300 text-zinc-950 border-transparent",
            external: true,
        },
        {
            type: "a",
            href: `tel:${siteConfig.phone}`,
            label: "Call",
            icon: "📞",
            className: "bg-white/5 text-zinc-100 border-white/10 hover:bg-white/10",
        },
        {
            type: "a",
            href: siteConfig.maps,
            label: "Directions",
            icon: "📍",
            className: "bg-white/5 text-zinc-100 border-white/10 hover:bg-white/10",
            external: true,
        },
        {
            type: "a",
            href: siteConfig.instagram,
            label: "Instagram",
            icon: "📷",
            className: "bg-white/5 text-zinc-100 border-white/10 hover:bg-white/10",
            external: true,
        },
        {
            type: "link",
            to: "/contact",
            label: "Booking Form",
            icon: "📝",
            className: "bg-white/5 text-zinc-100 border-white/10 hover:bg-white/10",
        },
    ];

    return (
        // Hidden on mobile because you already have StickyCTA
        <div
            className={[
                "hidden md:block fixed right-5 bottom-5 z-[60] transition",
                hidden ? "translate-y-24 opacity-0 pointer-events-none" : "opacity-100",
            ].join(" ")}
        >
            {/* Actions */}
            <div
                className={[
                    "flex flex-col items-end gap-2 mb-3 transition-all origin-bottom-right",
                    open
                        ? "opacity-100 scale-100 translate-y-0"
                        : "opacity-0 scale-95 translate-y-2 pointer-events-none",
                ].join(" ")}
            >
                {actions.map((a) => {
                    const common =
                        "group flex items-center gap-2 rounded-2xl border px-4 py-3 text-sm font-extrabold shadow-xl shadow-black/25 transition active:scale-[0.99]";

                    if (a.type === "link") {
                        return (
                            <Link
                                key={a.label}
                                to={a.to}
                                onClick={() => setOpen(false)}
                                className={`${common} ${a.className}`}
                            >
                                <span className="text-lg">{a.icon}</span>
                                <span className="whitespace-nowrap">{a.label}</span>
                            </Link>
                        );
                    }

                    return (
                        <a
                            key={a.label}
                            href={a.href}
                            target={a.external ? "_blank" : undefined}
                            rel={a.external ? "noreferrer" : undefined}
                            onClick={() => setOpen(false)}
                            className={`${common} ${a.className}`}
                        >
                            <span className="text-lg">{a.icon}</span>
                            <span className="whitespace-nowrap">{a.label}</span>
                        </a>
                    );
                })}

                {/* Small hint box */}
                <div className="max-w-[220px] rounded-2xl border border-white/10 bg-zinc-950/80 backdrop-blur px-4 py-3 text-xs text-zinc-300">
                    Fastest booking: WhatsApp your <span className="font-extrabold">dates + guests</span>.
                </div>
            </div>

            {/* Toggle button */}
            <button
                onClick={() => setOpen((v) => !v)}
                className={[
                    "h-14 w-14 rounded-full grid place-items-center border shadow-2xl shadow-black/40 transition",
                    open
                        ? "bg-white/10 border-white/20"
                        : "bg-gradient-to-r from-teal-300 to-sky-300 text-zinc-950 border-transparent",
                ].join(" ")}
                aria-label="Open contact menu"
            >
                <span className="text-2xl">{open ? "✕" : "☎️"}</span>
            </button>
        </div>
    );
}