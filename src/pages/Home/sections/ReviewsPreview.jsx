import { Link } from "react-router-dom";
import { reviews } from "../../../data/reviews";
import { siteConfig } from "../../../data/siteConfig";

function Stars({ rating = 5 }) {
    return (
        <div className="text-sm">
            {"★★★★★".slice(0, rating)}
            <span className="text-white/25">{"★★★★★".slice(rating)}</span>
        </div>
    );
}

export default function ReviewsPreview() {
    const top = reviews.slice(0, 3);

    return (
        <section className="border-t border-white/10 bg-zinc-950/70">
            <div className="mx-auto max-w-6xl px-4 py-14">
                <div className="flex items-end justify-between gap-4">
                    <div>
                        <h2 className="text-2xl md:text-3xl font-black tracking-tight">
                            Guests say nice things (we approve) 😄
                        </h2>
                        <p className="mt-2 text-zinc-300 leading-relaxed max-w-2xl">
                            Short version: views + pool + calm vibes = happy humans.
                        </p>
                    </div>

                    <div className="hidden md:flex gap-2">
                        <Link
                            to="/reviews"
                            className="px-4 py-2 rounded-2xl border border-white/10 bg-white/5 font-extrabold text-sm hover:bg-white/10 transition"
                        >
                            Read more →
                        </Link>
                        <a
                            href={siteConfig.maps}
                            target="_blank"
                            rel="noreferrer"
                            className="px-4 py-2 rounded-2xl bg-gradient-to-r from-teal-300 to-sky-300 text-zinc-950 font-extrabold text-sm hover:opacity-95 transition"
                        >
                            Open on Maps ↗
                        </a>
                    </div>
                </div>

                <div className="mt-8 grid gap-4 lg:grid-cols-3">
                    {top.map((r, idx) => (
                        <div
                            key={idx}
                            className="rounded-3xl border border-white/10 bg-white/5 p-5 hover:bg-white/10 transition"
                        >
                            <Stars rating={r.rating} />
                            <p className="mt-3 text-zinc-200/90 leading-relaxed">“{r.text}”</p>
                            <div className="mt-4 text-sm font-extrabold text-zinc-300">— {r.name}</div>
                        </div>
                    ))}
                </div>

                <div className="mt-8 md:hidden grid grid-cols-2 gap-2">
                    <Link
                        to="/reviews"
                        className="px-4 py-3 rounded-2xl border border-white/10 bg-white/5 font-extrabold text-sm text-center hover:bg-white/10 transition"
                    >
                        Read more →
                    </Link>
                    <a
                        href={siteConfig.maps}
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-3 rounded-2xl bg-gradient-to-r from-teal-300 to-sky-300 text-zinc-950 font-extrabold text-sm text-center hover:opacity-95 transition"
                    >
                        Maps ↗
                    </a>
                </div>
            </div>
        </section>
    );
}