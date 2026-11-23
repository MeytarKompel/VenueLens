import { Routes, Route } from "react-router";
import "./App.css";
import { HomePage } from "./pages/HomePage/HomePage";
import { VenuePage } from "./pages/VenuePage/VenuePage";
import { FavoritesPage } from "./pages/FavoritesPage/FavoritesPage";

function App() {
  const addToFavs = (id) => {
    console.log(`id: ${id} added to favs :)`);
  };
  return (
    <Routes>
      <Route path="/" element={<HomePage addToFavs={addToFavs}/>} />
      <Route path="/venue/:id" element={<VenuePage addToFavs={addToFavs}/>} />
      <Route path="/favorites" element={<FavoritesPage />} />
    </Routes>
  );
}

export default App;
