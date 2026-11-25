import { Link } from "react-router";
import venues from "../../data/venues.json";
import "./VenueCard.css";

export function VenueCard({ favorites, toggleFavorites }) {
  return (
    <div className="venue-card">
      {venues.map((venue) => (
        <div key={venue.id} className="venue-details">
          <Link to={`/venue/${venue.id}`} className="venue-link">
            <div>{venue.name}</div>
            <div>{venue.city}</div>
            <div>{venue.type}</div>
            <div>Description: {venue.description}</div>
            <div className="amenities">
              Amenities:
              {venue.amenities.map((amenity) => (
                <span key={amenity}>{amenity} </span>
              ))}
            </div>
            <div>Capacity: {venue.capacity} People</div>
            <div>Price (Per Hour): {venue.pricePerHour}₪</div>
            <div>
              Accessible: {venue.accessible ? "Accessible" : "Not Accessible"}
            </div>
            <div>Rating: {venue.rating} ⭐️</div>
            <img src={venue.image} className="venue-image" />
          </Link>
          <button
            type="button"
            className={`add-to-favorites ${
              favorites.includes(venue.id) ? "is-favorite" : ""
            }`}
            onClick={() => toggleFavorites(venue.id)}
            aria-label={
              favorites.includes(venue.id)
                ? "Remove from favorites"
                : "Add to favorites"
            }
          >
            {favorites.includes(venue.id) ? "❤️" : "♡"}
          </button>{" "}
        </div>
      ))}
    </div>
  );
}
