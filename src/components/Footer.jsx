import { Link } from "react-router-dom";
import { siteConfig } from "../data/siteConfig";

export default function Footer() {
    const waText = encodeURIComponent(
        `Hi! I want to book a stay at ${siteConfig.name}. Dates: ____ to ____ , Guests: ____`
    );
    const waLink = `https://wa.me/${siteConfig.whatsapp}?text=${waText}`;

    return (
        <footer className="border-t border-white/10 bg-zinc-950">
            <div className="mx-auto max-w-6xl px-4 py-10">
                <div className="grid gap-8 lg:grid-cols-3">
                    <div>
                        <div className="font-extrabold text-lg">{siteConfig.name}</div>
                        <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
                            Your serene escape in nature — Lake View • Infinity Pool • Sunset
                            Points • Multi-Cuisine Dining.
                        </p>

                        <div className="mt-4 flex flex-wrap gap-2">
                            <a
                                href={waLink}
                                target="_blank"
                                rel="noreferrer"
                                className="px-4 py-2 rounded-xl font-bold bg-gradient-to-r from-teal-300 to-sky-300 text-zinc-950"
                            >
                                WhatsApp
                            </a>
                            <a
                                href={`tel:${siteConfig.phone}`}
                                className="px-4 py-2 rounded-xl border border-white/10 bg-white/5 font-bold"
                            >
                                Call
                            </a>
                            <a
                                href={siteConfig.maps}
                                target="_blank"
                                rel="noreferrer"
                                className="px-4 py-2 rounded-xl border border-white/10 bg-white/5 font-bold"
                            >
                                Directions
                            </a>
                        </div>
                    </div>

                    <div className="text-sm">
                        <div className="font-extrabold">Quick Links</div>
                        <div className="mt-3 grid gap-2 text-zinc-300">
                            <Link className="hover:text-white" to="/about">About</Link>
                            <Link className="hover:text-white" to="/stay">Stay</Link>
                            <Link className="hover:text-white" to="/amenities">Amenities</Link>
                            <Link className="hover:text-white" to="/gallery">Gallery</Link>
                            <Link className="hover:text-white" to="/reviews">Reviews</Link>
                            <Link className="hover:text-white" to="/contact">Contact</Link>
                        </div>
                    </div>

                    <div className="text-sm">
                        <div className="font-extrabold">Address</div>
                        <p className="mt-3 text-zinc-300 leading-relaxed">
                            {siteConfig.address}
                        </p>

                        <a
                            href={siteConfig.instagram}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex mt-4 items-center gap-2 text-zinc-300 hover:text-white font-bold"
                        >
                            Instagram ↗
                        </a>
                    </div>
                </div>

                <div className="mt-10 pt-6 border-t border-white/10 text-xs text-zinc-400 flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between">
                    <span>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</span>
                    <span className="text-zinc-500">Built for fast bookings ⚡</span>
                </div>
            </div>
        </footer>
    );
}