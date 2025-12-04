import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private dataSubject = new Subject<number>();
  data$ = this.dataSubject.asObservable();

  constructor(private http: HttpClient) {}

  getProduct(id = 1) {
    return this.http.get(`https://dummyjson.com/products/${id}`);
  }

  sendData(data: number) {
    this.dataSubject.next(data);
  }
}
