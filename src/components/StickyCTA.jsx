import { siteConfig } from "../data/siteConfig";

export default function StickyCTA() {
    const waText = encodeURIComponent(
        `Hi! I want to book a stay at ${siteConfig.name}. Dates: ____ to ____ , Guests: ____`
    );
    const waLink = `https://wa.me/${siteConfig.whatsapp}?text=${waText}`;

    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden border-t border-white/10 bg-zinc-950/80 backdrop-blur">
            <div className="mx-auto max-w-6xl px-3 py-2 grid grid-cols-3 gap-2">
                <a
                    href={`tel:${siteConfig.phone}`}
                    className="rounded-xl border border-white/10 bg-white/5 py-3 text-center font-extrabold text-sm text-zinc-100 active:scale-[0.99]"
                >
                    📞 Call
                </a>

                <a
                    href={waLink}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-xl bg-gradient-to-r from-teal-300 to-sky-300 py-3 text-center font-extrabold text-sm text-zinc-950 active:scale-[0.99]"
                >
                    💬 WhatsApp
                </a>

                <a
                    href={siteConfig.maps}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-xl border border-white/10 bg-white/5 py-3 text-center font-extrabold text-sm text-zinc-100 active:scale-[0.99]"
                >
                    📍 Directions
                </a>
            </div>
        </div>
    );
}