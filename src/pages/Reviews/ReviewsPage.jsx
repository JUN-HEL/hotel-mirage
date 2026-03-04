import { reviews } from "../../data/reviews";
import { siteConfig } from "../../data/siteConfig";

function Stars({ rating = 5 }) {
    return (
        <div className="text-sm">
            {"★★★★★".slice(0, rating)}
            <span className="text-white/25">{"★★★★★".slice(rating)}</span>
        </div>
    );
}

export default function ReviewsPage() {
    return (
        <div className="mx-auto max-w-6xl px-4 py-10">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                    <h1 className="text-3xl md:text-4xl font-black tracking-tight">
                        Reviews
                    </h1>
                    <p className="mt-2 text-zinc-300 leading-relaxed max-w-2xl">
                        Real guests. Real vibes. (And yes, the infinity pool gets mentioned a lot 😄)
                    </p>
                </div>

                <a
                    href={siteConfig.maps}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex justify-center px-4 py-3 rounded-2xl bg-gradient-to-r from-teal-300 to-sky-300 text-zinc-950 font-extrabold hover:opacity-95 transition"
                >
                    Open on Google Maps ↗
                </a>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {reviews.map((r, idx) => (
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
        </div>
    );
}