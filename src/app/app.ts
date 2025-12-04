import { Component, OnInit, signal } from '@angular/core';
import { BehaviorSubject, Observable, ReplaySubject, Subject } from 'rxjs';
import { CommonModule } from '@angular/common';
import { Router, RouterOutlet } from '@angular/router';
import { MenuService } from '../menu/menu.service';

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  protected readonly title = signal('angular-practice-old');
  submitMessage = 'Form is invalid';
  user?: string | null;

  constructor(private router: Router, private menuService: MenuService) {}

  ngOnInit() {
    //Reference - https://medium.com/@jaydeepvpatil225/observables-and-subjects-in-angular-a4d73dfa5bb
    /*
    While plain Observables are unicast 
    (each subscribed Observer owns an 
    independent execution of the Observable), 
    Subjects are multicast.
    */
    /* -----Observable----- */
    // let observable = new Observable<number>((ele) => ele.next(Math.random()));
    // observable.subscribe((result) => {
    //   console.log(result);
    // });
    // observable.subscribe((result) => {
    //   console.log(result);
    // });
    // observable.subscribe((result) => {
    //   console.log(result);
    // });
    // /* -----Subject----- */
    // let subject = new Subject<number>();
    // subject.subscribe((result) => {
    //   console.log(result);
    // });
    // subject.subscribe((result) => {
    //   console.log(result);
    // });
    // subject.subscribe((result) => {
    //   console.log(result);
    // });
    // subject.next(Math.random());
    /* -----BehaviorSubject----- */
    // let behaviorSubject = new BehaviorSubject<number>(0);
    // behaviorSubject.subscribe((num) => {
    //   console.log(`first_subscriber - ${num}`);
    // });
    // behaviorSubject.subscribe((num) => {
    //   console.log(`second_subscriber - ${num}`);
    // });
    // behaviorSubject.next(1);
    /* -----ReplaySubject----- */
    // let replaySubject = new ReplaySubject(2);
    // replaySubject.next(111);
    // replaySubject.next(222);
    // replaySubject.next(333);
    // replaySubject.subscribe((e) => {
    //   console.log(`First Subscriber - ${e}`);
    // });
    // replaySubject.next(444);
    // replaySubject.subscribe((e) => {
    //   console.log(`Second Subscriber - ${e}`);
    // });
    // replaySubject.next(555);
    // this.menuService.getUser().subscribe((u) => {
    //   this.user = u;
    // });
  }

  onSubmit(form: {}) {
    console.log(form);
  }

  handleProduct() {
    this.router.navigate(['product']);
  }

  handleUser() {
    this.menuService.setUser('Doe');
  }
}
