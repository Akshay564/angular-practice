import { Component, OnInit } from '@angular/core';
import { ProductService } from './product-service';
import { from } from 'rxjs/internal/observable/from';
import { mergeMap } from 'rxjs/internal/operators/mergeMap';
import { concatMap } from 'rxjs/internal/operators/concatMap';
import { Card } from '../card/card';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-product',
  templateUrl: './product.html',
  imports: [Card],
  styleUrl: './product.css',
})
export class Product implements OnInit {
  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.productService.data$.subscribe((data) => console.log(data));
    this.productService.getProduct().subscribe((response) => console.log(response));
    this.productService.sendData(1);
    /*     this.searchInput.valueChanges
      .pipe(
        debounceTime(300),
        switchMap((term) => this.searchService.search(term))
      )
      .subscribe((result) => {
        this.results = result;
      }); */
    /*     this.searchInput.valueChanges
      .pipe(
        debounceTime(300),
        switchMap((term) => this.searchService.search(term))
      )
      .subscribe((result) => {
        this.results = result;
      }); */
    /*     from([1, 2, 3])
      .pipe(mergeMap((id) => this.productService.getProduct(id)))
      .subscribe(console.log);
    from([1, 2, 3])
      .pipe(concatMap((id) => this.productService.getProduct(id)))
      .subscribe(console.log); */

    const promise = new Promise((resolve) =>
      setTimeout(() => {
        resolve('Promise resolved!');
      }, 1000)
    );

    promise.then((value) => console.log(value));

    const observable = new Observable((observer) => {
      let count = 0;
      const interval = setInterval(() => {
        observer.next(count++);
        if (count > 3) {
          observer.complete();
          clearInterval(interval);
        }
      }, 1000);
    });

    const subscription = observable.subscribe({
      next: (value) => {
        if (value == 2) subscription.unsubscribe();
        console.log('Observable', value);
      },
      complete: () => console.log('Done'),
    });
  }
}
