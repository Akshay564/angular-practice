import { Component } from '@angular/core';
import { Item } from './item/item';
import { NgFor } from '@angular/common';

interface ItemI {
  id: number;
  name: string;
}

@Component({
  selector: 'app-track-by',
  imports: [Item, NgFor],
  templateUrl: './track-by.html',
  styleUrl: './track-by.css',
})
export class TrackBy {
  items: ItemI[] = [
    { id: 1, name: 'Item 1' },
    { id: 2, name: 'Item 2' },
    { id: 3, name: 'Item 3' },
  ];

  refreshItems() {
    this.items = [
      { id: 1, name: 'Item 1 (Updated)' },
      { id: 2, name: 'Item 2 (Updated)' },
      { id: 3, name: 'Item 3 (Updated)' },
      { id: 4, name: 'Item 4 (Updated)' },
    ];
  }

  trackByFn(index: number, item: ItemI): number {
    return item.id; // Track items by their unique ID
  }
}
