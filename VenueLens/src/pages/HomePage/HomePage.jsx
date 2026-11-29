import { useState } from "react";
import venues from "../../data/venues.json";
import { Header } from "../../components/Header/Header";
import { VenueCard } from "../../components/VenueCard/VenueCard";
import "./HomePage.css";

export function HomePage({ favorites, toggleFavorites }) {
  const [selectedCity, setSelectedCity] = useState("All");

  // Get unique cities from JSON
  const cities = [...new Set(venues.map((venue) => venue.city))];

  // Filter venues by selected city
  const filteredVenues = venues.filter((venue) => {
    return selectedCity === "All" || venue.city === selectedCity;
  });

  return (
    <>
      <Header />

      <div className="home-page">
        <div className="venues-toolbar">
          <div className="venues-count">
            <h2>{filteredVenues.length} Spaces</h2>
            <p>Find your perfect space</p>
          </div>

          <div className="city-filter">
            <label htmlFor="city">Filter by city</label>

            <select
              id="city"
              value={selectedCity}
              onChange={(event) => setSelectedCity(event.target.value)}
            >
              <option value="All">All Cities</option>

              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>
        </div>

        <VenueCard
          venues={filteredVenues}
          favorites={favorites}
          toggleFavorites={toggleFavorites}
        />
      </div>
    </>
  );
}
