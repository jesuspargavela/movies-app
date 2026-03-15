import { useContext } from "react";

import { FavoriteMoviesContext } from "../contexts/FavoriteMoviesContext";

function useFavoriteMovies() {
  return useContext(FavoriteMoviesContext);
}

export default useFavoriteMovies;
