import { Component, ElementRef, HostListener, Input, OnDestroy, OnInit } from '@angular/core';
import { menu } from '../menu/menu-data';
import { MenuService } from '../menu/menu.service';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-menu-item',
  imports: [NgClass],
  templateUrl: './menu-item.html',
  styleUrl: './menu-item.css',
})
export class MenuItem implements OnDestroy, OnInit {
  @Input() item!: menu;
  @Input() level: number = 0;

  constructor(private el: ElementRef, private menuService: MenuService) {}

  ngOnInit() {}

  toggle(event: MouseEvent) {
    event.stopPropagation();
    if (this.item.children) {
      this.item.isOpen = !this.item.isOpen;
      if (this.item.isOpen) {
        this.menuService.register(this.item);
      } else {
        this.menuService.clearClosed();
      }
    }
  }

  @HostListener('document:click', ['$event.target'])
  onClickOutside(target: EventTarget | null) {
    const clickedElement = target as HTMLElement | null;
    if (clickedElement && !this.el.nativeElement.contains(clickedElement)) {
      this.item.isOpen = false;
      this.menuService.clearClosed();
    }
  }

  ngOnDestroy() {
    this.menuService.clearClosed();
  }
}
