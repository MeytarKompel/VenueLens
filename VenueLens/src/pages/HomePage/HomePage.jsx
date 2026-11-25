import { Header } from "../../components/Header/Header";
import { VenueCard } from "../../components/VenueCard/VenueCard";

export function HomePage({ favorites, toggleFavorites }) {
  return (
    <>
      <Header />
      <div className="main-section">
        <VenueCard favorites={favorites} toggleFavorites={toggleFavorites} />
      </div>
    </>
  );
}
