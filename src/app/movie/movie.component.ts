import { Component, OnInit, Input, EventEmitter, Output } from "@angular/core";
import { MoviesService } from "../movie.service";

@Component({
  selector: "app-movie",
  templateUrl: "./movie.component.html",
  styleUrls: ["./movie.component.css"]
})
export class MovieComponent implements OnInit {
  @Input() movieName: string;
  @Output() movieClicked = new EventEmitter();

  constructor(private MoviesService: MoviesService) {}

  ngOnInit() {}

  onClicked() {
    //this.movieClicked.emit();
    this.MoviesService.deleteMovie(this.movieName);
  }
}
