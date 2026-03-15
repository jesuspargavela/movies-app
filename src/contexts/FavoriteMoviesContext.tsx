import { createContext, useState } from "react";

import type { Movie } from "../models/Movie";

interface FavoriteMoviesContextType {
  favoriteMovies: Movie[];
  setFavoriteMovies: React.Dispatch<React.SetStateAction<Movie[]>>;
}

const FavoriteMoviesContext = createContext<
  FavoriteMoviesContextType | undefined
>(undefined);

function FavoriteMoviesProvider({ children }: { children: React.ReactNode }) {
  const [favoriteMovies, setFavoriteMovies] = useState<Movie[]>([]);

  return (
    <FavoriteMoviesContext.Provider
      value={{ favoriteMovies, setFavoriteMovies }}
    >
      {children}
    </FavoriteMoviesContext.Provider>
  );
}

export {
  FavoriteMoviesContext,
  FavoriteMoviesProvider,
};
