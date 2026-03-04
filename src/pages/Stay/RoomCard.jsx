import { buildWhatsAppLink } from "../../utils/links";
import { siteConfig } from "../../data/siteConfig";

export default function RoomCard({ room }) {
    const message =
        `Hi! I want to check availability at ${siteConfig.name}.\n\n` +
        `Room: ${room.title}\n` +
        `Dates: ____ to ____\nGuests: ____\n` +
        `Please share tariff + booking details.`;

    const waLink = buildWhatsAppLink(message);

    return (
        <div className="rounded-3xl border border-white/10 bg-white/5 overflow-hidden hover:bg-white/10 transition">
            <div className="relative h-48 w-full">
                <img
                    src={room.image}
                    alt={room.title}
                    className="h-full w-full object-cover"
                    loading="lazy"
                    onError={(e) => (e.currentTarget.style.display = "none")}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3">
                    <span className="text-sm font-extrabold">{room.title}</span>
                    <span className="text-xs font-extrabold rounded-full border border-white/10 bg-black/30 px-3 py-1">
                        Max {room.maxGuests}
                    </span>
                </div>
            </div>

            <div className="p-5">
                <p className="text-sm text-zinc-300 leading-relaxed">{room.desc}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                    {room.features.map((f) => (
                        <span
                            key={f}
                            className="text-xs font-extrabold rounded-full border border-white/10 bg-zinc-950/40 px-3 py-1"
                        >
                            ✨ {f}
                        </span>
                    ))}
                </div>

                <div className="mt-4 flex items-center justify-between gap-3">
                    <div className="text-lg font-black">{room.price}</div>
                    <a
                        href={waLink}
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-2 rounded-2xl bg-gradient-to-r from-teal-300 to-sky-300 text-zinc-950 font-extrabold hover:opacity-95 transition"
                    >
                        Check Availability
                    </a>
                </div>
            </div>
        </div>
    );
}