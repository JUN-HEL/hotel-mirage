import { amenities, amenityCategories } from "../../data/amenities";
import { siteConfig } from "../../data/siteConfig";
import { buildWhatsAppLink } from "../../utils/links";

export default function AmenitiesPage() {
    const msg =
        `Hi! I want to know more about amenities at ${siteConfig.name}.\n` +
        `Dates: ____ to ____\nGuests: ____\n` +
        `Please share details.`;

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
                        Amenities
                    </h1>
                    <p className="mt-3 text-zinc-200/90 leading-relaxed max-w-2xl">
                        Everything you need for a smooth, comfy stay — plus the views that do the real work 😄
                    </p>

                    <div className="mt-6 flex flex-wrap gap-3">
                        <a
                            href={waLink}
                            target="_blank"
                            rel="noreferrer"
                            className="px-5 py-3 rounded-2xl font-extrabold bg-gradient-to-r from-teal-300 to-sky-300 text-zinc-950 hover:opacity-95 transition"
                        >
                            Ask on WhatsApp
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

            {/* Categories quick view */}
            <section className="mx-auto max-w-6xl px-4 py-12">
                <h2 className="text-2xl md:text-3xl font-black tracking-tight">
                    Quick overview
                </h2>
                <p className="mt-2 text-zinc-300 leading-relaxed max-w-2xl">
                    Simple grouping so guests can scan fast.
                </p>

                <div className="mt-8 grid gap-4 lg:grid-cols-2">
                    {amenityCategories.map((c) => (
                        <div key={c.name} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                            <div className="text-lg font-extrabold">{c.name}</div>
                            <div className="mt-3 flex flex-wrap gap-2">
                                {c.items.map((i) => (
                                    <span
                                        key={i}
                                        className="text-xs font-extrabold rounded-full border border-white/10 bg-zinc-950/40 px-3 py-1"
                                    >
                                        ✅ {i}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Full list */}
            <section className="border-t border-white/10 bg-white/5">
                <div className="mx-auto max-w-6xl px-4 py-12">
                    <h2 className="text-2xl md:text-3xl font-black tracking-tight">
                        Full amenities list
                    </h2>

                    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {amenities.map((a) => (
                            <div
                                key={a.title}
                                className="rounded-3xl border border-white/10 bg-zinc-950/40 p-5 hover:bg-zinc-950/55 transition"
                            >
                                <div className="text-2xl">{a.icon}</div>
                                <div className="mt-2 font-extrabold">{a.title}</div>
                                <div className="mt-2 text-sm text-zinc-300 leading-relaxed">
                                    {a.desc}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-10">
                        <a
                            href={waLink}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex w-full md:w-auto justify-center px-5 py-3 rounded-2xl font-extrabold bg-gradient-to-r from-teal-300 to-sky-300 text-zinc-950 hover:opacity-95 transition"
                        >
                            Confirm amenities on WhatsApp
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}