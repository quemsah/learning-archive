import { Subject } from "rxjs";

export class MoviesService {
  private movies = ["Pulp fiction"];
  moviesUpdated = new Subject();

  addMovie(movieName: string) {
    this.movies.push(movieName);
    this.moviesUpdated.next();
  }

  getMovies() {
    return [...this.movies];
  }

  deleteMovie(movieName: string) {
    this.movies = this.movies.filter(movie => movie !== movieName);
    this.moviesUpdated.next();
  }
}
