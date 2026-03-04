import RoomCard from "./RoomCard";
import { rooms, packages } from "../../data/rooms";
import { siteConfig } from "../../data/siteConfig";
import { buildWhatsAppLink, buildCallLink } from "../../utils/links";

export default function StayPage() {
    const generalMsg =
        `Hi! I want to book a stay at ${siteConfig.name}.\n\n` +
        `Dates: ____ to ____\nGuests: ____\nRoom preference: ____\n` +
        `Please share availability + tariff.`;

    const waLink = buildWhatsAppLink(generalMsg);

    return (
        <div>
            {/* Hero */}
            <section className="relative overflow-hidden border-b border-white/10">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: "url(/images/hero/lake.jpg)" }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-zinc-950" />

                <div className="relative mx-auto max-w-6xl px-4 py-14 md:py-18">
                    <h1 className="text-3xl md:text-5xl font-black tracking-tight">
                        Stay & Packages
                    </h1>
                    <p className="mt-3 text-zinc-200/90 leading-relaxed max-w-2xl">
                        Choose your vibe — lake view rooms, premium comfort, and family-friendly stays.
                    </p>

                    <div className="mt-6 flex flex-wrap gap-3">
                        <a
                            href={waLink}
                            target="_blank"
                            rel="noreferrer"
                            className="px-5 py-3 rounded-2xl font-extrabold bg-gradient-to-r from-teal-300 to-sky-300 text-zinc-950 hover:opacity-95 transition"
                        >
                            WhatsApp Booking
                        </a>
                        <a
                            href={buildCallLink()}
                            className="px-5 py-3 rounded-2xl font-extrabold border border-white/10 bg-white/5 hover:bg-white/10 transition"
                        >
                            Call Now
                        </a>
                    </div>
                </div>
            </section>

            {/* Rooms */}
            <section className="mx-auto max-w-6xl px-4 py-12">
                <div className="flex items-end justify-between gap-4">
                    <div>
                        <h2 className="text-2xl md:text-3xl font-black tracking-tight">
                            Room Options
                        </h2>
                        <p className="mt-2 text-zinc-300 leading-relaxed">
                            Tap “Check Availability” and we’ll share tariff + confirmation steps.
                        </p>
                    </div>
                </div>

                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {rooms.map((r) => (
                        <RoomCard key={r.id} room={r} />
                    ))}
                </div>
            </section>

            {/* Packages */}
            <section className="border-t border-white/10 bg-white/5">
                <div className="mx-auto max-w-6xl px-4 py-12">
                    <h2 className="text-2xl md:text-3xl font-black tracking-tight">
                        Packages
                    </h2>
                    <p className="mt-2 text-zinc-300 leading-relaxed max-w-2xl">
                        Want deals or custom packages? WhatsApp us — we reply fast ✅
                    </p>

                    <div className="mt-8 grid gap-4 lg:grid-cols-3">
                        {packages.map((p) => (
                            <div
                                key={p.title}
                                className="rounded-3xl border border-white/10 bg-zinc-950/40 p-5 hover:bg-zinc-950/55 transition"
                            >
                                <div className="text-lg font-extrabold">{p.title}</div>
                                <p className="mt-2 text-sm text-zinc-300 leading-relaxed">{p.desc}</p>
                                <div className="mt-4 text-xs text-zinc-400">{p.note}</div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8">
                        <a
                            href={waLink}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex w-full md:w-auto justify-center px-5 py-3 rounded-2xl font-extrabold bg-gradient-to-r from-teal-300 to-sky-300 text-zinc-950 hover:opacity-95 transition"
                        >
                            Ask for tariff on WhatsApp
                        </a>
                    </div>
                </div>
            </section>

            {/* Booking steps */}
            <section className="mx-auto max-w-6xl px-4 py-12">
                <h2 className="text-2xl md:text-3xl font-black tracking-tight">
                    How booking works
                </h2>

                <div className="mt-6 grid gap-4 md:grid-cols-3">
                    {[
                        { t: "1) Message us", d: "Send dates + guest count + room preference." },
                        { t: "2) Get availability", d: "We reply with tariff + available options." },
                        { t: "3) Confirm booking", d: "We guide you through confirmation steps." },
                    ].map((s) => (
                        <div key={s.t} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                            <div className="font-extrabold">{s.t}</div>
                            <div className="mt-2 text-sm text-zinc-300 leading-relaxed">{s.d}</div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}