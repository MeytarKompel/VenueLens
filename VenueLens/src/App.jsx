import { Routes, Route } from "react-router";
import "./App.css";
import { HomePage } from "./pages/HomePage/HomePage";
import { VenuePage } from "./pages/VenuePage/VenuePage";
import { FavoritesPage } from "./pages/FavoritesPage/FavoritesPage";

function App() {
  const addToFavorites = (id) => {
    console.log(`id: ${id} added to favs :)`);
  };
  return (
    <Routes>
      <Route path="/" element={<HomePage addToFavorites={addToFavorites}/>} />
      <Route path="/venue/:id" element={<VenuePage addToFavorites={addToFavorites}/>} />
      <Route path="/favorites" element={<FavoritesPage />} />
    </Routes>
  );
}

export default App;
