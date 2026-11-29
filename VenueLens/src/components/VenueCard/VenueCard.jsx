import { Link } from "react-router";
import venues from "../../data/venues.json";
import "./VenueCard.css";

export function VenueCard({ favorites, toggleFavorites }) {
  return (
    <div className="venue-card">
      {venues.map((venue) => (
        <div key={venue.id} className="venue-details">
          <Link to={`/venue/${venue.id}`} className="venue-link">
            <img src={venue.image} alt={venue.name} className="venue-image" />

            <div className="venue-card-info">
              <div className="venue-row">
                <div className="venue-name">{venue.name}</div>
                <div className="venue-rating">⭐ {venue.rating}</div>
              </div>

              <div className="venue-location">
                <img
                  src="/images/icons/location.png"
                  className="location-icon-image"
                  alt=""
                />
                {venue.city}
              </div>

              <div className="venue-row">
                <div className="venue-cap">
                  <img
                    src="/images/icons/people.png"
                    className="people-icon-image"
                    alt=""
                  />
                  Up to {venue.capacity} people
                </div>
                <div className="venue-price">₪{venue.pricePerHour} / hour</div>
              </div>
            </div>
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
