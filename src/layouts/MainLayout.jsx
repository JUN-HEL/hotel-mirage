import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import StickyCTA from "../components/StickyCTA";
import WhatsAppFloat from "../components/WhatsAppFloat";

export default function MainLayout() {
    return (
        <div className="min-h-screen bg-zinc-950 text-zinc-100">
            <Navbar />
            <main className="pt-16 pb-16 md:pb-0">
                <Outlet />
            </main>
            <Footer />
            <StickyCTA />
            <WhatsAppFloat />
        </div>
    );
}