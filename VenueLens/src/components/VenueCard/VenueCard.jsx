import { useNavigate } from 'react-router';
import venues from '../../data/venues.json';
import './VenueCard.css'



export function VenueCard(){

    const navigate = useNavigate();
    const venuePageNav = (id) => {
        navigate(`/venue/${id}`)
    }


    return (
        <div className="venue-card">
            {venues.map((venue) =>(
                <div key={venue.id} className="venue-details" onClick={() =>{venuePageNav(venue.id)}}>
                    <div>{venue.name}</div>
                    <div>{venue.city}</div>
                    <div>{venue.type}</div>
                    <div>Description: {venue.description}</div>
                    <div className='amenities'>
                        Amenities: 
                        {venue.amenities.map((amenity) => (
                        <span key= {amenity}>{amenity} </span>
                    ))}
                    </div>
                    <div>Capacity: {venue.capacity} People</div>
                    <div>Price (Per Hour): {venue.pricePerHour}</div>
                    <div>Accessible: {venue.accessible ? "Accessible" : "Not Accessible"}</div>
                    <div>Rating: {venue.rating} ⭐️</div>
                    <img src={venue.image} className='venue-image'/>
                    <button className='add-to-favorites'>❤️</button>



                </div>
            ))}
        </div>
    );
};