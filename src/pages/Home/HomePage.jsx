import Hero from "./sections/Hero";
import Highlights from "./sections/Highlights";
import FeaturedGallery from "./sections/FeaturedGallery";
import ReviewsPreview from "./sections/ReviewsPreview";
import LocationPreview from "./sections/LocationPreview";

export default function HomePage() {
    return (
        <div>
            <Hero />
            <Highlights />
            <FeaturedGallery />
            <ReviewsPreview />
            <LocationPreview />
        </div>
    );
}