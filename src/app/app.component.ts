import { Component, OnInit } from "@angular/core";
import * as $ from "jquery";
declare const enableDarkMode: any;

@Component({
  selector: "app-root",
  templateUrl: "./app.component.html",
  styleUrls: ["./app.component.css"]
})
export class AppComponent implements OnInit {
  title = "to-be-filled";
  ngOnInit() {
    //иначе даркмод начнется до прорисовки всего
    //и будет половина даркмод, половина нет
    $(document).ready(function() {
      //включен по умолчанию
      enableDarkMode();
      $("#dark-mode").click(function(event) {
        enableDarkMode();
      });
    });
  }
}
