import { Header } from "../../components/Header/Header";
import { VenueCard } from "../../components/VenueCard/VenueCard";
import "../HomePage/Homepage.css";

export function HomePage({ favorites, toggleFavorites }) {
  return (
    <>
      <Header />
      <div className="details-line">You can see all our spaces in here</div>
      <div className="main-section">
        <VenueCard favorites={favorites} toggleFavorites={toggleFavorites} />
      </div>
    </>
  );
}
