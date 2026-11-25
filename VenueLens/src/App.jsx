import { Routes, Route } from "react-router";
import "./App.css";
import { HomePage } from "./pages/HomePage/HomePage";
import { VenuePage } from "./pages/VenuePage/VenuePage";
import { FavoritesPage } from "./pages/FavoritesPage/FavoritesPage";
import { useState } from "react";
import { useNavigate } from "react-router";

function App() {
  const [favorites, setFavorites] = useState([]);
  const addToFavorites = (id) => {
    setFavorites((prevFavorites) => {
      if (prevFavorites.includes(id)) {
        return prevFavorites;
      }
      return [...prevFavorites, id];
    });
    console.log(`id: ${id} added to favs :), In Favorites: ${favorites}`);
  };

  const navigate = useNavigate();
  const backButton = () => {
    console.log("click");
    navigate("/");
  };
  return (
    <Routes>
      <Route path="/" element={<HomePage addToFavorites={addToFavorites} />} />
      <Route
        path="/venue/:id"
        element={<VenuePage addToFavorites={addToFavorites} backButton={backButton} />}
      />
      <Route
        path="/favorites"
        element={<FavoritesPage favorites={favorites}  backButton={backButton}/>}
      />
    </Routes>
  );
}

export default App;
