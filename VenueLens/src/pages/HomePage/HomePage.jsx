import { Header } from "../../components/Header/Header";
import { VenueCard } from "../../components/VenueCard/VenueCard";

export function HomePage({ addToFavs }) {
  return (
    <>
      <Header />
      <div className="main-section">
        <VenueCard addToFavs= { addToFavs }/>
      </div>
    </>
  );
}
