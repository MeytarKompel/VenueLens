import { useParams, useNavigate } from "react-router";
import venues from "../../data/venues.json";
import { Header } from "../../components/Header/Header";
import "./VenuePage.css";

export function VenuePage({ addToFavorites }) {
  const navigate = useNavigate();
  const backButton = () => {
    console.log("click");
    navigate("/");
  };


  const { id } = useParams();

  const venue = venues.find((venue) => String(venue.id) === id);

  if (!venue) {
    return <div>Venue not found</div>;
  }

  return (
    <>
      <Header />
      <div className="venue-page">
        <button onClick={backButton} className="backBtn">
          Back
        </button>
        <div>{venue.name}</div>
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
        <div>Price (Per Hour): {venue.pricePerHour}</div>
        <div>
          Accessible: {venue.accessible ? "Accessible" : "Not Accessible"}
        </div>
        <div>Rating: {venue.rating} ⭐️</div>
        <img src={venue.image} className="venue-image-page" />
        <button className="add-to-favorites-page" onClick={() =>addToFavorites(venue.id)}>❤️</button>
      </div>
    </>
  );
}
