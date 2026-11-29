import { useParams } from "react-router";
import venues from "../../data/venues.json";
import { Header } from "../../components/Header/Header";
import "./VenuePage.css";
import Button from "@mui/material/Button";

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

      <Button variant="contained" className="backBtn" onClick={backButton}>
        Back
      </Button>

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

            <div className="venue-location-page">
              <img
                src="/images/icons/location.png"
                className="location-icon-image"
                alt=""
              />
              {venue.city}
            </div>
            <div className="venue-rating-page">⭐ {venue.rating}</div>
            <div className="venue-row-page">
              <div className="venue-cap-page">
                <img
                  src="/images/icons/people.png"
                  className="people-icon-image"
                  alt=""
                />
                Up to {venue.capacity} people
              </div>
              <div className="venue-price-page">
                Price: ₪{venue.pricePerHour} / hour
              </div>
            </div>
            <div>
              <div>{venue.type}</div>
              <div className="description-section">
                <h2>Description</h2>
                {venue.description}
              </div>
              <div className="amenities">
                <h2 className="amenities-title">Amenities</h2>
                {venue.amenities.map((amenity) => (
                  <span key={amenity} className="single-amenity">
                    {amenity}
                  </span>
                ))}
              </div>
              <div className="accessible-section">
                Accessible:{" "}
                <span
                  className={
                    venue.accessible ? "is-accessible" : "not-accessible"
                  }
                >
                  {venue.accessible ? "Accessible" : "Not Accessible"}
                </span>
              </div>
            </div>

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
