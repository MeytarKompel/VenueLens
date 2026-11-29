import { Link } from 'react-router';
import './Header.css'

export function Header() {
  return (
    <div className="header">
      <Link to={"/"} className="left-section">VenueLens</Link>
      <div className="right-section">
      <Link to={"/favorites"} className="favorites">♡ Favorites</Link>
      </div>
    </div>
  );
}
