import { Injectable } from '@angular/core';
import { menu } from '../menu/menu-data';
import { BehaviorSubject, Subject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class MenuService {
  private openItems: menu[] = [];

  register(item: menu) {
    this.openItems.push(item);
  }

  closeAll() {
    this.openItems.forEach((item) => (item.isOpen = false));
    this.openItems = [];
  }

  clearClosed() {
    this.openItems = this.openItems.filter((item) => item.isOpen);
  }

  private user$ = new BehaviorSubject<string | null>('John');

  setUser(user: string) {
    this.user$.next(user);
  }

  getUser() {
    return this.user$.asObservable();
  }
}
