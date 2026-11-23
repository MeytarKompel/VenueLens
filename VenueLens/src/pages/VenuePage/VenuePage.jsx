import { useParams } from 'react-router';
import venues from '../../data/venues.json';

export function VenuePage() {
    const { id } = useParams();

    const venue = venues.find(
        (venue) => String(venue.id) === id
    );

    if (!venue) {
        return <div>Venue not found</div>;
    }

    return (
        <div>
            <h1>{venue.name}</h1>
            <p>{venue.city}</p>
            <p>{venue.description}</p>
        </div>
    );
}