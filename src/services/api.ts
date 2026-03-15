import type { Movie } from "../models/Movie";

export const getMovies = async () => {
    try {
        const response = await fetch("https://jsonfakery.com/movies/simple-paginate");
        if (!response.ok) throw new Error("Network response was not ok, try again");
        const json = await response.json();
        return json;
    } catch (error) {
        console.error(error);
    }
};

export const getMoviesBasedOnQuery = (query: string, movies: Movie[]) => {
    const queryRegex = new RegExp(query, "gi");
    return movies.filter((movie: Movie) => {
        if (movie.original_title.match(queryRegex)) {
            return movie;
        }
    });
};
