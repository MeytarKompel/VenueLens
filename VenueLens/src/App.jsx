import { Routes, Route } from "react-router";
import "./App.css";
import { HomePage } from "./pages/HomePage/HomePage";
import { VenuePage } from "./pages/VenuePage/VenuePage";

function App() {
  return (
    <Routes>
      <Route index element={<HomePage/>}/>
      <Route path="/venue/:id" element={<VenuePage/>}/>
    </Routes>
  );
}

export default App;
