import { siteConfig } from "../../data/siteConfig";
import { buildWhatsAppLink } from "../../utils/links";

export default function AboutPage() {
    const msg =
        `Hi! I want to know more about ${siteConfig.name}.\n` +
        `Dates: ____ to ____\nGuests: ____\n` +
        `Please share details + tariff.`;

    const waLink = buildWhatsAppLink(msg);

    return (
        <div>
            {/* Hero */}
            <section className="relative overflow-hidden border-b border-white/10">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: "url(/images/hero/sunset.jpg)" }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-zinc-950" />

                <div className="relative mx-auto max-w-6xl px-4 py-14 md:py-18">
                    <h1 className="text-3xl md:text-5xl font-black tracking-tight">
                        About {siteConfig.name}
                    </h1>
                    <p className="mt-3 text-zinc-200/90 leading-relaxed max-w-2xl">
                        A nature-first stay designed for lake views, infinity pool vibes, and sunsets that
                        make you forget your notifications exist 🌄
                    </p>

                    <div className="mt-6 flex flex-wrap gap-3">
                        <a
                            href={waLink}
                            target="_blank"
                            rel="noreferrer"
                            className="px-5 py-3 rounded-2xl font-extrabold bg-gradient-to-r from-teal-300 to-sky-300 text-zinc-950 hover:opacity-95 transition"
                        >
                            Book / Enquire on WhatsApp
                        </a>
                        <a
                            href={siteConfig.maps}
                            target="_blank"
                            rel="noreferrer"
                            className="px-5 py-3 rounded-2xl font-extrabold border border-white/10 bg-white/5 hover:bg-white/10 transition"
                        >
                            Get Directions
                        </a>
                    </div>
                </div>
            </section>

            {/* Story */}
            <section className="mx-auto max-w-6xl px-4 py-12">
                <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
                    <div>
                        <h2 className="text-2xl md:text-3xl font-black tracking-tight">
                            The idea
                        </h2>
                        <p className="mt-3 text-zinc-300 leading-relaxed">
                            {siteConfig.name} is built around a simple concept: a quick getaway from Pune that
                            feels like a full reset. Nature views, relaxing pool time, and a calm ambience for
                            couples, families, and groups.
                        </p>
                        <p className="mt-3 text-zinc-300 leading-relaxed">
                            This page is intentionally clear and booking-focused — because pretty sites are cool,
                            but confirmed bookings are cooler 😄
                        </p>
                    </div>

                    <div className="rounded-3xl border border-white/10 bg-white/5 overflow-hidden">
                        <div className="relative h-64 w-full">
                            <img
                                src="/images/hero/lake.jpg"
                                alt="Lake view"
                                className="h-full w-full object-cover"
                                loading="lazy"
                                onError={(e) => (e.currentTarget.style.display = "none")}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                            <div className="absolute bottom-4 left-4 right-4">
                                <div className="text-sm font-extrabold">Lake view mornings</div>
                                <div className="text-xs text-zinc-200/80 mt-1">
                                    Add your best resort shots here.
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Why choose */}
                <div className="mt-10">
                    <h2 className="text-2xl md:text-3xl font-black tracking-tight">
                        Why guests choose this place
                    </h2>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {[
                            { t: "Infinity Pool", d: "Your main character moment: unlocked." },
                            { t: "Lake View Vibes", d: "Peaceful scenery and calm energy." },
                            { t: "Sunset Points", d: "Golden hour never misses here." },
                            { t: "Food & Dining", d: "Multi-cuisine options for all." },
                            { t: "Family + Couple Friendly", d: "Everyone finds their comfort zone." },
                            { t: "Near Pune", d: "Quick drive, huge vibe change." },
                        ].map((x) => (
                            <div key={x.t} className="rounded-3xl border border-white/10 bg-white/5 p-5 hover:bg-white/10 transition">
                                <div className="font-extrabold">{x.t}</div>
                                <div className="mt-2 text-sm text-zinc-300 leading-relaxed">{x.d}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* CTA */}
                <div className="mt-10 rounded-3xl border border-white/10 bg-gradient-to-br from-teal-300/10 to-sky-300/10 p-6">
                    <div className="text-xl font-black">Ready to plan your stay?</div>
                    <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
                        Send dates + guests + room preference. We’ll reply with availability and tariff.
                    </p>

                    <div className="mt-5 flex flex-wrap gap-3">
                        <a
                            href={waLink}
                            target="_blank"
                            rel="noreferrer"
                            className="px-5 py-3 rounded-2xl font-extrabold bg-gradient-to-r from-teal-300 to-sky-300 text-zinc-950 hover:opacity-95 transition"
                        >
                            WhatsApp Now
                        </a>
                        <a
                            href={siteConfig.instagram}
                            target="_blank"
                            rel="noreferrer"
                            className="px-5 py-3 rounded-2xl font-extrabold border border-white/10 bg-white/5 hover:bg-white/10 transition"
                        >
                            Instagram ↗
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}