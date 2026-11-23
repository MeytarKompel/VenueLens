import { Header } from "../../components/Header/Header";
import { VenueCard } from "../../components/VenueCard/VenueCard";

export function HomePage({ addToFavorites }) {
  return (
    <>
      <Header />
      <div className="main-section">
        <VenueCard addToFavorites= { addToFavorites }/>
      </div>
    </>
  );
}
