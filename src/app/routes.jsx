import HomePage from "../pages/Home/HomePage";
import AboutPage from "../pages/About/AboutPage";
import StayPage from "../pages/Stay/StayPage";
import AmenitiesPage from "../pages/Amenities/AmenitiesPage";
import GalleryPage from "../pages/Gallery/GalleryPage";
import ReviewsPage from "../pages/Reviews/ReviewsPage";
import ContactPage from "../pages/Contact/ContactPage";

export const routes = [
    { path: "/", element: <HomePage /> },
    { path: "/about", element: <AboutPage /> },
    { path: "/stay", element: <StayPage /> },
    { path: "/amenities", element: <AmenitiesPage /> },
    { path: "/gallery", element: <GalleryPage /> },
    { path: "/reviews", element: <ReviewsPage /> },
    { path: "/contact", element: <ContactPage /> },
];