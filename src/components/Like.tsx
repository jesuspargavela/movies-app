import { useState } from "react";

import { FaHeart } from "react-icons/fa";

import useFavoriteMovies from "../hooks/useFavoriteMovies";

import type { Movie } from "../models/Movie";

import "./like.css";

interface LikeProps {
  movie: Movie;
  isLiked: boolean;
}

function Like(props: LikeProps) {
  const favs = useFavoriteMovies();

  const [isHeartClicked, setIsHeartClicked] = useState<boolean>(props.isLiked);

  const handleHeartClicked = (movie: Movie) => {
    if (!isHeartClicked) {
      setIsHeartClicked(true);
      favs!.setFavoriteMovies((prevState: Movie[]) => [...prevState, movie]);
    } else {
      setIsHeartClicked(false);
      favs!.setFavoriteMovies(
        favs!.favoriteMovies.filter(
          (m: Movie) => m.movie_id !== movie.movie_id,
        ),
      );
    }
  };

  return (
    <FaHeart
      className={`heart-icon ${isHeartClicked ? "heart-icon-selected" : "heart-icon-not-selected"} `}
      onClick={() => handleHeartClicked(props.movie)}
    />
  );
}

export default Like;
