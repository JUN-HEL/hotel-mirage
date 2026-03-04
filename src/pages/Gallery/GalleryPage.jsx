import { useMemo, useState } from "react";
import { galleryImages } from "../../data/gallery";

const ALL = "All";

export default function GalleryPage() {
    const [filter, setFilter] = useState(ALL);

    const tags = useMemo(() => {
        const set = new Set(galleryImages.map((g) => g.tag));
        return [ALL, ...Array.from(set)];
    }, []);

    const filtered = useMemo(() => {
        if (filter === ALL) return galleryImages;
        return galleryImages.filter((g) => g.tag === filter);
    }, [filter]);

    return (
        <div className="mx-auto max-w-6xl px-4 py-10">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                    <h1 className="text-3xl md:text-4xl font-black tracking-tight">
                        Gallery
                    </h1>
                    <p className="mt-2 text-zinc-300 leading-relaxed max-w-2xl">
                        The vibe: infinity pool, lake views, sunsets, and comfy stays 📸
                    </p>
                </div>

                <div className="flex flex-wrap gap-2">
                    {tags.map((t) => (
                        <button
                            key={t}
                            onClick={() => setFilter(t)}
                            className={[
                                "px-4 py-2 rounded-2xl border text-sm font-extrabold transition",
                                filter === t
                                    ? "border-white/20 bg-white/10 text-white"
                                    : "border-white/10 bg-white/5 text-zinc-200 hover:bg-white/10",
                            ].join(" ")}
                        >
                            {t}
                        </button>
                    ))}
                </div>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((img) => (
                    <div
                        key={img.src}
                        className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5"
                    >
                        <img
                            src={img.src}
                            alt={img.alt}
                            className="h-64 w-full object-cover transition duration-500 group-hover:scale-[1.04]"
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

            {filtered.length === 0 && (
                <div className="mt-10 text-center text-zinc-300">
                    No photos for this category yet.
                </div>
            )}
        </div>
    );
}