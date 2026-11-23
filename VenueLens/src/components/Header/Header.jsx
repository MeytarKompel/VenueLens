import { Link } from 'react-router';
import './Header.css'

export function Header() {
  return (
    <div className="header">
      <div className="left-section">VenueLens</div>
      <div className="right-section">
      <Link to={"/favorites"} className="favorites">Favorites</Link>
      </div>
    </div>
  );
}
