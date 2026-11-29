import venues from "../../data/venues.json";
import { Link } from "react-router";
import Card from "@mui/material/Card";
import Button from "@mui/material/Button";
import { Header } from "../../components/Header/Header";
export function FavoritesPage({ favorites, toggleFavorites, backButton }) {
  const favoritesVenues = venues.filter((venue) =>
    favorites.includes(venue.id),
  );

  return (
    <>
    <Header />
      <Button variant="contained" onClick={backButton} className="backBtn">
        Back
      </Button>
      <div className="venue-card">
        {favoritesVenues.length === 0 && <p className="noFavoritesText">No favorite venues yet.</p>}
        {favoritesVenues.map((venue) => (
          <Card key={venue.id} className="venue-details" sx={{ maxWidth: 345 }}>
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
            <button
              type="button"
              className="add-to-favorites is-favorite"
              onClick={() => toggleFavorites(venue.id)}
            >
              ❤️
            </button>
          </Card>
        ))}
      </div>
    </>
  );
}
