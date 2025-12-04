import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-item',
  imports: [CommonModule],
  templateUrl: './item.html',
  styleUrl: './item.css',
})
export class Item {
  @Input() item!: { id: number; name: string };
  timestamp: number = 0;

  ngOnInit() {
    this.timestamp = Date.now(); // Update timestamp when component is initialized  }
  }
}
