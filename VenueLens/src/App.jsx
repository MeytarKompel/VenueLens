import { Routes, Route } from "react-router";
import "./App.css";
import { HomePage } from "./pages/HomePage/HomePage";
import { VenuePage } from "./pages/VenuePage/VenuePage";
import { FavoritesPage } from "./pages/FavoritesPage/FavoritesPage";
import { useState } from "react";

function App() {
  const [favorites, setFavorites] = useState([]);
  const addToFavorites = (id) => {
    setFavorites((prevFavorites) => {
        if(prevFavorites.includes(id)){
            return prevFavorites;
        }
        return [...prevFavorites, id];
    })
    console.log(`id: ${id} added to favs :), In Favorites: ${favorites}`);
  };
  return (
    <Routes>
      <Route path="/" element={<HomePage addToFavorites={addToFavorites} />} />
      <Route
        path="/venue/:id"
        element={<VenuePage addToFavorites={addToFavorites} />}
      />
      <Route path="/favorites" element={<FavoritesPage favorites={favorites} />} />
    </Routes>
  );
}

export default App;
