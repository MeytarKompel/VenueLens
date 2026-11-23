import { Routes, Route } from "react-router";
import "./App.css";
import { HomePage } from "./pages/HomePage/HomePage";
import { VenuePage } from "./pages/VenuePage/VenuePage";
import { FavoritesPage } from "./pages/FavoritesPage/FavoritesPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage/>}/>
      <Route path="/venue/:id" element={<VenuePage/>}/>
      <Route path="/favorites" element={<FavoritesPage/>} />
    </Routes>
  );
}

export default App;
