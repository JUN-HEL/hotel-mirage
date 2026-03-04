import { Link } from "react-router-dom";
import { siteConfig } from "../../../data/siteConfig";

export default function Hero() {
    const waText = encodeURIComponent(
        `Hi! I’d like to check availability at ${siteConfig.name}. Dates: ____ to ____ , Guests: ____`
    );
    const waLink = `https://wa.me/${siteConfig.whatsapp}?text=${waText}`;

    return (
        <section className="relative overflow-hidden">
            {/* Background image */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: "url(/images/hero/pool.jpg)" }}
            />
            {/* Overlays */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/45 to-zinc-950" />
            <div className="absolute -top-28 -left-24 h-80 w-80 rounded-full bg-teal-400/20 blur-3xl" />
            <div className="absolute -bottom-32 -right-24 h-96 w-96 rounded-full bg-sky-400/20 blur-3xl" />

            <div className="relative mx-auto max-w-6xl px-4 py-14 md:py-20">
                <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
                    {/* Left */}
                    <div>
                        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold text-zinc-200">
                            <span className="h-2 w-2 rounded-full bg-teal-300" />
                            Panshet • Pune • Under 40km
                        </div>

                        <h1 className="mt-5 text-4xl md:text-6xl font-black tracking-tight">
                            {siteConfig.name}
                        </h1>

                        <p className="mt-4 text-zinc-200/90 text-base md:text-lg leading-relaxed">
                            Your serene escape in nature —{" "}
                            <span className="font-extrabold">{siteConfig.locationShort}</span>.
                            <br className="hidden md:block" />
                            Lake View • Infinity Pool • Sunset Points • Multi-Cuisine Dining
                        </p>

                        {/* Chips */}
                        <div className="mt-6 flex flex-wrap gap-2">
                            {["Infinity Pool", "Lake View", "Sunset Points", "Staycation Vibes"].map(
                                (t) => (
                                    <span
                                        key={t}
                                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-extrabold text-zinc-100"
                                    >
                                        ✨ {t}
                                    </span>
                                )
                            )}
                        </div>

                        {/* CTA */}
                        <div className="mt-8 flex flex-wrap gap-3">
                            <a
                                href={waLink}
                                target="_blank"
                                rel="noreferrer"
                                className="px-5 py-3 rounded-2xl font-extrabold bg-gradient-to-r from-teal-300 to-sky-300 text-zinc-950 hover:opacity-95 transition"
                            >
                                WhatsApp Booking
                            </a>
                            <a
                                href={`tel:${siteConfig.phone}`}
                                className="px-5 py-3 rounded-2xl font-extrabold border border-white/10 bg-white/5 hover:bg-white/10 transition"
                            >
                                Call Now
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

                        {/* Micro trust row */}
                        <div className="mt-8 grid grid-cols-3 gap-3 max-w-lg">
                            {[
                                { a: "Lake", b: "View Stays" },
                                { a: "Infinity", b: "Pool" },
                                { a: "Golden", b: "Sunsets" },
                            ].map((s) => (
                                <div
                                    key={s.a}
                                    className="rounded-2xl border border-white/10 bg-black/30 backdrop-blur px-4 py-3"
                                >
                                    <div className="text-lg font-black">{s.a}</div>
                                    <div className="text-xs font-bold text-zinc-200/80">{s.b}</div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-6 text-xs text-zinc-300/80">
                            Instagram:{" "}
                            <a
                                href={siteConfig.instagram}
                                target="_blank"
                                rel="noreferrer"
                                className="font-extrabold underline underline-offset-4 hover:text-white"
                            >
                                the_mountain_mirage ↗
                            </a>
                        </div>
                    </div>

                    {/* Right: Insta-like image stack */}
                    <div className="lg:pl-10">
                        <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur p-4 shadow-2xl shadow-black/40">
                            <div className="flex items-center justify-between gap-3">
                                <div className="text-sm font-extrabold">Most Beautiful</div>
                                <Link
                                    to="/gallery"
                                    className="text-xs font-extrabold text-zinc-200 hover:text-white underline underline-offset-4"
                                >
                                    View Gallery →
                                </Link>
                            </div>

                            <div className="mt-4 grid grid-cols-3 gap-3">
                                {[
                                    { src: "/images/hero/pool.jpg", label: "Infinity" },
                                    { src: "/images/hero/lake.jpg", label: "Lake View" },
                                    { src: "/images/hero/sunset.jpg", label: "Sunset" },
                                ].map((img) => (
                                    <div
                                        key={img.label}
                                        className="relative overflow-hidden rounded-2xl border border-white/10"
                                    >
                                        <img
                                            src={img.src}
                                            alt={img.label}
                                            className="h-28 w-full object-cover"
                                            loading="lazy"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                        <div className="absolute bottom-2 left-2 text-xs font-extrabold">
                                            {img.label}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-4 rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm text-zinc-200/90">
                                🎯 Fast booking on WhatsApp. Share your dates + guest count and we’ll reply with tariff & availability.
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}