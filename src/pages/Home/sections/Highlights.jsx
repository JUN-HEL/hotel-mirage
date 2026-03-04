import { Link } from "react-router-dom";

const highlights = [
    {
        title: "Infinity Pool Views",
        desc: "Relax with panoramic scenery — perfect for photos and sunsets.",
    },
    {
        title: "Lake View Escape",
        desc: "Peaceful mornings, fresh air, and calm water views.",
    },
    {
        title: "Sunset Points",
        desc: "Golden-hour spots that feel unreal (bring your camera!).",
    },
    {
        title: "Multi-Cuisine Dining",
        desc: "Comfort food + local favorites, served fresh.",
    },
    {
        title: "Perfect Staycation",
        desc: "Couples, families, and groups — everyone fits in.",
    },
    {
        title: "Quick Pune Getaway",
        desc: "Under 40km — short drive, big vibe change.",
    },
];

export default function Highlights() {
    return (
        <section className="border-t border-white/10 bg-zinc-950">
            <div className="mx-auto max-w-6xl px-4 py-14">
                <div className="flex items-end justify-between gap-4">
                    <div>
                        <h2 className="text-2xl md:text-3xl font-black tracking-tight">
                            Why you’ll love it here
                        </h2>
                        <p className="mt-2 text-zinc-300 leading-relaxed max-w-2xl">
                            The vibe is simple: nature + comfort + views. Everything on this page is built to
                            convert a “nice” into a booking 😄
                        </p>
                    </div>

                    <Link
                        to="/amenities"
                        className="hidden md:inline-flex px-4 py-2 rounded-2xl border border-white/10 bg-white/5 font-extrabold text-sm hover:bg-white/10 transition"
                    >
                        See all amenities →
                    </Link>
                </div>

                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {highlights.map((h) => (
                        <div
                            key={h.title}
                            className="rounded-3xl border border-white/10 bg-white/5 p-5 hover:bg-white/10 transition"
                        >
                            <div className="text-lg font-extrabold">{h.title}</div>
                            <div className="mt-2 text-sm text-zinc-300 leading-relaxed">
                                {h.desc}
                            </div>

                            <div className="mt-4 inline-flex items-center gap-2 text-xs font-extrabold text-zinc-200/80">
                                <span className="h-2 w-2 rounded-full bg-teal-300" />
                                Insta-friendly
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-8 md:hidden">
                    <Link
                        to="/amenities"
                        className="inline-flex w-full justify-center px-4 py-3 rounded-2xl border border-white/10 bg-white/5 font-extrabold hover:bg-white/10 transition"
                    >
                        See all amenities →
                    </Link>
                </div>
            </div>
        </section>
    );
}