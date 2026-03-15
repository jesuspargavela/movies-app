import { BrowserRouter, Routes, Route } from "react-router";

import MainLayout from "./layouts/MainLayout";

import Home from "./pages/Home";
import Favorites from "./pages/Favorites";

import { FavoriteMoviesProvider } from "./contexts/FavoriteMoviesContext";

function App() {
  return (
    <FavoriteMoviesProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="/favorites" element={<Favorites />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </FavoriteMoviesProvider>
  );
}

export default App;
