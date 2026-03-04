import { siteConfig } from "../../../data/siteConfig";

export default function LocationPreview() {
    const waText = encodeURIComponent(
        `Hi! I want to book a stay at ${siteConfig.name}. Dates: ____ to ____ , Guests: ____`
    );
    const waLink = `https://wa.me/${siteConfig.whatsapp}?text=${waText}`;

    return (
        <section className="border-t border-white/10 bg-zinc-950">
            <div className="mx-auto max-w-6xl px-4 py-14">
                <div className="grid gap-6 lg:grid-cols-2 lg:items-center">
                    <div>
                        <h2 className="text-2xl md:text-3xl font-black tracking-tight">
                            Location & booking
                        </h2>
                        <p className="mt-2 text-zinc-300 leading-relaxed">
                            Easy drive from Pune. Tap directions, or just WhatsApp your dates and guests.
                        </p>

                        <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-5">
                            <div className="font-extrabold">{siteConfig.name}</div>
                            <div className="mt-2 text-sm text-zinc-300 leading-relaxed">
                                {siteConfig.address}
                            </div>

                            <div className="mt-5 flex flex-wrap gap-2">
                                <a
                                    href={siteConfig.maps}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="px-4 py-2 rounded-2xl bg-gradient-to-r from-teal-300 to-sky-300 text-zinc-950 font-extrabold hover:opacity-95 transition"
                                >
                                    📍 Directions
                                </a>
                                <a
                                    href={`tel:${siteConfig.phone}`}
                                    className="px-4 py-2 rounded-2xl border border-white/10 bg-white/5 font-extrabold hover:bg-white/10 transition"
                                >
                                    📞 Call
                                </a>
                                <a
                                    href={waLink}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="px-4 py-2 rounded-2xl border border-white/10 bg-white/5 font-extrabold hover:bg-white/10 transition"
                                >
                                    💬 WhatsApp
                                </a>
                            </div>

                            <div className="mt-4 text-xs text-zinc-400">
                                Pro tip: Send dates + guest count → we reply with availability + tariff.
                            </div>
                        </div>
                    </div>

                    {/* Map / Visual */}
                    <div className="rounded-3xl border border-white/10 bg-white/5 overflow-hidden">
                        <div className="relative h-72 w-full">
                            <img
                                src="/images/hero/lake.jpg"
                                alt="Lake view"
                                className="h-full w-full object-cover"
                                loading="lazy"
                                onError={(e) => (e.currentTarget.style.display = "none")}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                            <div className="absolute bottom-4 left-4 right-4">
                                <div className="text-sm font-extrabold">Open in Google Maps</div>
                                <div className="text-xs text-zinc-200/80 mt-1">
                                    Add iframe embed later for an on-page map.
                                </div>
                            </div>
                        </div>

                        <div className="p-5">
                            <a
                                href={siteConfig.maps}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex w-full justify-center px-4 py-3 rounded-2xl border border-white/10 bg-white/5 font-extrabold hover:bg-white/10 transition"
                            >
                                📍 Tap to open directions →
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}