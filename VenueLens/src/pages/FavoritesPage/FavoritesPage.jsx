import venues from "../../data/venues.json";
import { Link } from "react-router";
export function FavoritesPage({ favorites, backButton }) {
  const favoritesVenues = venues.filter((venue) =>
    favorites.includes(venue.id),
  );

  return (
    <>
      <button onClick={backButton} className="backBtn">
        Back
      </button>
      <div className="venue-card">
        {favoritesVenues.map((venue) => (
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
              <div>Price (Per Hour): {venue.pricePerHour}</div>
              <div>
                Accessible: {venue.accessible ? "Accessible" : "Not Accessible"}
              </div>
              <div>Rating: {venue.rating} ⭐️</div>
              <img src={venue.image} className="venue-image" />
            </Link>
          </div>
        ))}
      </div>
    </>
  );
}
