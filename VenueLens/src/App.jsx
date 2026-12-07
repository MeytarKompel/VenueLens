import { Routes, Route } from "react-router";
import "./App.css";
import { HomePage } from "./pages/HomePage/HomePage";
import { VenuePage } from "./pages/VenuePage/VenuePage";
import { FavoritesPage } from "./pages/FavoritesPage/FavoritesPage";
import { useState } from "react";
import { useNavigate } from "react-router";
import { ToastContainer, toast, Bounce } from "react-toastify";
import { PageNotFound } from "./pages/PageNotFound/PageNotFound";
import { Footer } from "./components/Footer/Footer";
import { Header } from "./components/Header/Header";

function App() {
  const [favorites, setFavorites] = useState([]);

  const toggleFavorites = (id) => {
    if (favorites.includes(id)) {
      setFavorites((prevFavorites) =>
        prevFavorites.filter((favoriteId) => favoriteId !== id),
      );

      toast.info("Venue removed from favorites!");
    } else {
      setFavorites((prevFavorites) => [...prevFavorites, id]);

      toast.success("Venue added to favorites!");
    }
  };

  const navigate = useNavigate();
  const backButton = () => {
    console.log("click");
    navigate("/");
  };
  return (
    <div className="app-layout">
      <Header />

      <main className="app-content">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                favorites={favorites}
                toggleFavorites={toggleFavorites}
              />
            }
          />

          <Route
            path="/venue/:id"
            element={
              <VenuePage
                favorites={favorites}
                toggleFavorites={toggleFavorites}
                backButton={backButton}
              />
            }
          />

          <Route
            path="/favorites"
            element={
              <FavoritesPage
                favorites={favorites}
                toggleFavorites={toggleFavorites}
                backButton={backButton}
              />
            }
          />

          <Route path="/*" element={<PageNotFound backButton={backButton} />} />
        </Routes>
      </main>

      <Footer />

      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        transition={Bounce}
      />
    </div>
  );
}

export default App;
