import { useState } from "react";

import { getMoviesBasedOnQuery } from "../services/api";

import type { Movie } from "../models/Movie";

import "./search-bar.css";

interface SearchBarProps {
  movies: Movie[];
  setSearchedMovies: React.Dispatch<React.SetStateAction<Movie[]>>;
}

function SearchBar({ movies, setSearchedMovies }: SearchBarProps) {
  const [searchQuery, setSearchQuery] = useState("");

  if (!searchQuery) setSearchedMovies(movies);

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSearchedMovies(getMoviesBasedOnQuery(searchQuery.trim(), movies));
  };

  return (
    <section className="search-bar-container">
      <form onSubmit={handleSubmit}>
        <div className="search-bar-content">
          <input
            className="search-input"
            type="search"
            name="search"
            placeholder="Search for movies..."
            onChange={(e) => setSearchQuery(e.target.value)}
            required
          />
          <button className="search-button" type="submit">
            Search
          </button>
        </div>
      </form>
    </section>
  );
}

export default SearchBar;
