import { useParams } from "react-router";
import venues from "../../data/venues.json";
import { Header } from "../../components/Header/Header";
import "./VenuePage.css";
import Button from '@mui/material/Button';

export function VenuePage({ favorites, toggleFavorites, backButton }) {
  const { id } = useParams();

  const venue = venues.find((venue) => String(venue.id) === id);

  if (!venue) {
    return <div>Venue not found</div>;
  }

  const isFavorite = favorites.includes(venue.id);

  return (
    <>
      <Header />

     <Button variant="contained" className="backBtn" onClick={backButton}>Back</Button>


      <div className="venue-page">
        <div className="venue-content">
          <div className="venue-image-container">
            <img
              src={venue.image}
              alt={venue.name}
              className="venue-image-page"
            />
          </div>

          <div className="venue-info">
            <h1>{venue.name}</h1>

            <div>{venue.city}</div>
            <div>{venue.type}</div>

            <div>Description: {venue.description}</div>

            <div className="amenities">
              Amenities:
              {venue.amenities.map((amenity) => (
                <span key={amenity}> {amenity} </span>
              ))}
            </div>

            <div>Capacity: {venue.capacity} People</div>
            <div>Price (Per Hour): {venue.pricePerHour}₪</div>

            <div>
              Accessible: {venue.accessible ? "Accessible" : "Not Accessible"}
            </div>

            <div>Rating: {venue.rating} ⭐️</div>

            <button
              type="button"
              className={`add-to-favorites-page ${
                isFavorite ? "is-favorite" : ""
              }`}
              onClick={() => toggleFavorites(venue.id)}
              aria-label={
                isFavorite ? "Remove from favorites" : "Add to favorites"
              }
            >
              {isFavorite ? "❤️" : "♡"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
