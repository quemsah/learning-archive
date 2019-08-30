import { Component, OnInit, OnDestroy } from "@angular/core";
import { Subscription } from "rxjs";

import { MoviesService } from "./movie.service";

@Component({
  selector: "app-movies",
  templateUrl: "./movies.component.html"
  //styleUrls: ['./movies.component.css']
})
export class MoviesComponent implements OnInit, OnDestroy {
  movieName = "Inception";
  movies = [];
  isDisabled = true;
  private movieSubscription: Subscription;

  constructor(private moviesService: MoviesService) {
    setTimeout(() => {
      //   this.movieName ='Pulp Fiction';
      this.isDisabled = false;
    }, 1600);
  }

  ngOnInit() {
    this.movies = this.moviesService.getMovies();
    this.movieSubscription = this.moviesService.moviesUpdated.subscribe(() => {
      this.movies = this.moviesService.getMovies();
    });
  }

  ngOnDestroy() {
    this.movieSubscription.unsubscribe();
  }

  onAddMovie(form) {
    if (form.valid) {
      // this.movies.push(form.value.movieName);
      this.moviesService.addMovie(form.value.movieName);
    }
  }

  onRemoveMovie(movieName: string) {
    this.movies = this.movies.filter(movie => movie !== movieName);
  }
}
