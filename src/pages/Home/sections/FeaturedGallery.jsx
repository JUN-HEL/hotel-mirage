import { Link } from "react-router-dom";
import { galleryImages } from "../../../data/gallery";

export default function FeaturedGallery() {
    const featured = galleryImages.slice(0, 6);

    return (
        <section className="border-t border-white/10 bg-zinc-950">
            <div className="mx-auto max-w-6xl px-4 py-14">
                <div className="flex items-end justify-between gap-4">
                    <div>
                        <h2 className="text-2xl md:text-3xl font-black tracking-tight">
                            A glimpse of the vibe
                        </h2>
                        <p className="mt-2 text-zinc-300 leading-relaxed max-w-2xl">
                            Infinity pool. Lake views. Sunset shots. The camera roll will be busy 📸
                        </p>
                    </div>

                    <Link
                        to="/gallery"
                        className="hidden md:inline-flex px-4 py-2 rounded-2xl border border-white/10 bg-white/5 font-extrabold text-sm hover:bg-white/10 transition"
                    >
                        View full gallery →
                    </Link>
                </div>

                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {featured.map((img) => (
                        <div
                            key={img.src}
                            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5"
                        >
                            <img
                                src={img.src}
                                alt={img.alt}
                                className="h-56 w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                                loading="lazy"
                                onError={(e) => (e.currentTarget.style.display = "none")}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3">
                                <span className="text-sm font-extrabold">{img.alt}</span>
                                <span className="text-xs font-extrabold rounded-full border border-white/10 bg-black/30 px-3 py-1">
                                    {img.tag}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-8 md:hidden">
                    <Link
                        to="/gallery"
                        className="inline-flex w-full justify-center px-4 py-3 rounded-2xl border border-white/10 bg-white/5 font-extrabold hover:bg-white/10 transition"
                    >
                        View full gallery →
                    </Link>
                </div>
            </div>
        </section>
    );
}