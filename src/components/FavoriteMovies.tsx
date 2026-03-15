import useFavoriteMovies from "../hooks/useFavoriteMovies";

import Like from "./Like";

import Card from "./shared/Card";

import type { Movie } from "../models/Movie";

import "./favorite-movies.css";

function FavoriteMovies() {
  const favs = useFavoriteMovies();

  return (
    <section className="favorite-movies-container">
      {favs!.favoriteMovies.map((m: Movie) => (
        <Card key={m.movie_id}>
          <div className="card-content">
            <Like movie={m} isLiked={true}/>
            <img
              className="favorite-movie-poster"
              src={m.poster_path}
              alt={m.original_title}
            />
          </div>
        </Card>
      ))}
    </section>
  );
}

export default FavoriteMovies;
