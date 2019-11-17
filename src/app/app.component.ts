import { AfterViewInit, Component } from '@angular/core';
import { MatSnackBar } from '@angular/material';

@Component({
  selector: 'agr-app',
  templateUrl: './app.component.html',
  styleUrls: [ './app.component.scss' ]
})
export class AppComponent implements AfterViewInit  {
  constructor(private snackBar: MatSnackBar) { }

  ngAfterViewInit() {
    this.snackBar.open('This project is under construction.', null, {
      verticalPosition: 'top'
    })
  }
}
