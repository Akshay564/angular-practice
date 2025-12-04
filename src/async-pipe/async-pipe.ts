import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-async-pipe',
  imports: [CommonModule],
  templateUrl: './async-pipe.html',
  styleUrl: './async-pipe.css',
})
export class AsyncPipe {
  greeting: Promise<string> | null = null;
  arrived: boolean = false;
  private resolve: Function | null = null;

  constructor() {
    this.reset();
  }

  reset() {
    this.arrived = false;
    this.greeting = new Promise<string>((resolve, reject) => {
      this.resolve = resolve;
    });
  }

  clicked() {
    if (this.arrived) {
      this.reset();
    } else {
      this.resolve!('hi there!');
      this.arrived = true;
    }
  }
}
