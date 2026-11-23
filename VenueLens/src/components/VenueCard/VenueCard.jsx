import venues from '../../data/venues.json';
import './VenueCard.css'
export function VenueCard(){
    return (
        <div className="venue-card">
            {venues.map((venue) =>(
                <div key={venue.id} className="venue-details">
                    <h2>{venue.name}</h2>
                    <p>{venue.city}</p>
                    <p>{venue.type}</p>
                    <p>Description: {venue.description}</p>
                    <div className='amenities'>
                        Amenities: 
                        {venue.amenities.map((amenity) => (
                        <span key={amenity}>{amenity} </span>
                    ))}
                    </div>
                    <p>Capacity: {venue.capacity} People</p>
                    <p>Price (Per Hour): {venue.pricePerHour}</p>
                    <p>Accessible: {venue.accessible ? "Accessible" : "Not Accessible"}</p>
                    <p>Rating: {venue.rating}</p>
                    <img src={venue.image} className='venue-image'/>



                </div>
            ))}
        </div>
    );
};