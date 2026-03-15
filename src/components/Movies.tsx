import Like from "./Like";

import Card from "./shared/Card";

import type { Movie } from "../models/Movie";

import "./movies.css";

interface MovieProps {
  movies: Movie[];
  searchedMovies: Movie[];
}

function Movies({ movies, searchedMovies }: MovieProps) {
  return (
    <section className="movies-container">
      {searchedMovies.length > 0
        ? searchedMovies.map((m: Movie) => (
            <Card key={m.movie_id}>
              <div className="card-content">
                <Like movie={m} isLiked={false} />
                <img
                  className="movie-poster"
                  src={m.poster_path}
                  alt={m.original_title}
                />
              </div>
            </Card>
          ))
        : movies.map((m: Movie) => (
            <Card key={m.movie_id}>
              <div className="card-content">
                <Like movie={m} isLiked={false} />
                <img
                  className="movie-poster"
                  src={m.poster_path}
                  alt={m.original_title}
                />
              </div>
            </Card>
          ))}
    </section>
  );
}

export default Movies;
