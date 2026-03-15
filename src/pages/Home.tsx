import { useState, useEffect } from "react";

import Movies from "../components/Movies";
import SearchBar from "../components/SearchBar";

import type { Movie } from "../models/Movie";

import { getMovies } from "../services/api";

import "./home.css";

function Home() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [searchedMovies, setSearchedMovies] = useState<Movie[]>([]);

  useEffect(() => {
    getMovies()
      .then((json) => {
        setMovies(json.data);
      })
      .catch((error) => console.error(error));
  }, []);

  return (
    <main className="main-container">
      <SearchBar movies={movies} setSearchedMovies={setSearchedMovies} />
      <Movies movies={movies} searchedMovies={searchedMovies} />
    </main>
  );
}

export default Home;
