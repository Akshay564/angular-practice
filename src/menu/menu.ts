import { Component, OnInit } from '@angular/core';
import { MENU_DATA } from './menu-data';
import { MenuItem } from '../menu-item/menu-item';
import {
  BehaviorSubject,
  debounceTime,
  Observable,
  of,
  Subject,
  switchMap,
  tap,
  throttleTime,
} from 'rxjs';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-menu',
  imports: [MenuItem, ReactiveFormsModule],
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu implements OnInit {
  menu = MENU_DATA;

  searchControl = new FormControl('');

  ngOnInit() {
    const observable = new Observable((obs) => obs.next(Math.random()));
    observable.subscribe(console.log);
    observable.subscribe(console.log);

    const subject = new Subject<number>();
    subject.subscribe(console.log);
    subject.subscribe(console.log);

    subject.next(124);

    const behaviorSubject = new BehaviorSubject<number>(1);
    behaviorSubject.subscribe(console.log);
    behaviorSubject.next(2);

    of(1, 2, 3, 4)
      .pipe(
        tap((val) => console.log('Before switchMap:', val)),
        switchMap((val) => of(val * 10)) // must return an observable
      )
      .subscribe((result) => console.log('Subscriber got:', result));

    this.searchControl.valueChanges.pipe(throttleTime(5000)).subscribe(console.log);
  }
}
