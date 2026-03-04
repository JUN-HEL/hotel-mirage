import { useMemo, useState } from "react";
import { siteConfig } from "../../data/siteConfig";

export default function ContactPage() {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [checkIn, setCheckIn] = useState("");
    const [checkOut, setCheckOut] = useState("");
    const [guests, setGuests] = useState("2");
    const [room, setRoom] = useState("Lake View Room");
    const [note, setNote] = useState("");

    const waLink = useMemo(() => {
        const msg =
            `Hi! I want to book a stay at ${siteConfig.name}.\n\n` +
            `Name: ${name || "—"}\n` +
            `Phone: ${phone || "—"}\n` +
            `Check-in: ${checkIn || "—"}\n` +
            `Check-out: ${checkOut || "—"}\n` +
            `Guests: ${guests || "—"}\n` +
            `Room: ${room || "—"}\n` +
            `Note: ${note || "—"}\n\n` +
            `Please share availability + tariff.`;
        return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(msg)}`;
    }, [name, phone, checkIn, checkOut, guests, room, note]);

    return (
        <div className="mx-auto max-w-6xl px-4 py-10">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
                {/* Left */}
                <div>
                    <h1 className="text-3xl md:text-4xl font-black tracking-tight">
                        Contact & Booking
                    </h1>
                    <p className="mt-2 text-zinc-300 leading-relaxed">
                        Fill the details and tap “Send on WhatsApp”. Fastest way to book ✅
                    </p>

                    <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-5">
                        <div className="font-extrabold">{siteConfig.name}</div>
                        <div className="mt-2 text-sm text-zinc-300 leading-relaxed">
                            {siteConfig.address}
                        </div>

                        <div className="mt-5 flex flex-wrap gap-2">
                            <a
                                href={`tel:${siteConfig.phone}`}
                                className="px-4 py-2 rounded-2xl border border-white/10 bg-white/5 font-extrabold hover:bg-white/10 transition"
                            >
                                📞 Call
                            </a>
                            <a
                                href={siteConfig.maps}
                                target="_blank"
                                rel="noreferrer"
                                className="px-4 py-2 rounded-2xl border border-white/10 bg-white/5 font-extrabold hover:bg-white/10 transition"
                            >
                                📍 Directions
                            </a>
                            <a
                                href={siteConfig.instagram}
                                target="_blank"
                                rel="noreferrer"
                                className="px-4 py-2 rounded-2xl border border-white/10 bg-white/5 font-extrabold hover:bg-white/10 transition"
                            >
                                📷 Instagram
                            </a>
                        </div>
                    </div>

                    <div className="mt-6 rounded-3xl border border-white/10 bg-gradient-to-br from-teal-300/10 to-sky-300/10 p-5">
                        <div className="font-extrabold">Booking tip</div>
                        <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
                            Send dates + guests + room preference. We’ll reply with availability and tariff.
                        </p>
                    </div>
                </div>

                {/* Right: Form */}
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                    <div className="grid gap-4">
                        <div className="grid gap-2">
                            <label className="text-sm font-extrabold">Your Name</label>
                            <input
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="h-11 rounded-2xl border border-white/10 bg-zinc-950/40 px-4 outline-none focus:border-white/20"
                                placeholder="Enter your name"
                            />
                        </div>

                        <div className="grid gap-2">
                            <label className="text-sm font-extrabold">Phone Number</label>
                            <input
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                className="h-11 rounded-2xl border border-white/10 bg-zinc-950/40 px-4 outline-none focus:border-white/20"
                                placeholder="Your mobile number"
                            />
                        </div>

                        <div className="grid gap-4 md:grid-cols-2">
                            <div className="grid gap-2">
                                <label className="text-sm font-extrabold">Check-in</label>
                                <input
                                    type="date"
                                    value={checkIn}
                                    onChange={(e) => setCheckIn(e.target.value)}
                                    className="h-11 rounded-2xl border border-white/10 bg-zinc-950/40 px-4 outline-none focus:border-white/20"
                                />
                            </div>

                            <div className="grid gap-2">
                                <label className="text-sm font-extrabold">Check-out</label>
                                <input
                                    type="date"
                                    value={checkOut}
                                    onChange={(e) => setCheckOut(e.target.value)}
                                    className="h-11 rounded-2xl border border-white/10 bg-zinc-950/40 px-4 outline-none focus:border-white/20"
                                />
                            </div>
                        </div>

                        <div className="grid gap-4 md:grid-cols-2">
                            <div className="grid gap-2">
                                <label className="text-sm font-extrabold">Guests</label>
                                <select
                                    value={guests}
                                    onChange={(e) => setGuests(e.target.value)}
                                    className="h-11 rounded-2xl border border-white/10 bg-zinc-950/40 px-4 outline-none focus:border-white/20"
                                >
                                    {["1", "2", "3", "4", "5", "6", "7", "8+"].map((g) => (
                                        <option key={g} value={g}>
                                            {g}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="grid gap-2">
                                <label className="text-sm font-extrabold">Room Preference</label>
                                <select
                                    value={room}
                                    onChange={(e) => setRoom(e.target.value)}
                                    className="h-11 rounded-2xl border border-white/10 bg-zinc-950/40 px-4 outline-none focus:border-white/20"
                                >
                                    <option>Lake View Room</option>
                                    <option>Premium Room</option>
                                    <option>Cottage / Villa</option>
                                    <option>Not sure (suggest)</option>
                                </select>
                            </div>
                        </div>

                        <div className="grid gap-2">
                            <label className="text-sm font-extrabold">Note (optional)</label>
                            <textarea
                                value={note}
                                onChange={(e) => setNote(e.target.value)}
                                className="min-h-[110px] rounded-2xl border border-white/10 bg-zinc-950/40 px-4 py-3 outline-none focus:border-white/20"
                                placeholder="Any special request? (early check-in, kids, food, etc.)"
                            />
                        </div>

                        <a
                            href={waLink}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-2 inline-flex justify-center px-5 py-3 rounded-2xl font-extrabold bg-gradient-to-r from-teal-300 to-sky-300 text-zinc-950 hover:opacity-95 transition"
                        >
                            💬 Send on WhatsApp
                        </a>

                        <div className="text-xs text-zinc-400 text-center">
                            No payment here — this just sends your details to WhatsApp.
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}