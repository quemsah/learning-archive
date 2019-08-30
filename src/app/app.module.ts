import { BrowserModule } from "@angular/platform-browser";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { MoviesService } from './movie.service';

import { AppRoutingModule } from "./app-routing.module";
import { AppComponent } from "./app.component";
import { MoviesComponent } from "./movies.component";
import { MovieComponent } from "./movie/movie.component";
import { HomeComponent } from "./home.component";


@NgModule({
  declarations: [AppComponent, MoviesComponent, MovieComponent, HomeComponent],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [MoviesService],
  bootstrap: [AppComponent]
})
export class AppModule {}
