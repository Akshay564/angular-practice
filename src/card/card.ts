import { AfterContentInit, Component, ContentChild, ElementRef, OnInit } from '@angular/core';

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card implements OnInit, AfterContentInit {
  @ContentChild('header', { read: ElementRef }) header?: ElementRef<HTMLElement>;
  @ContentChild('section', { read: ElementRef }) section?: ElementRef<HTMLElement>;

  ngOnInit() {
    console.log('ngOnInit');
  }

  ngAfterContentInit() {
    console.log(this.header?.nativeElement.textContent); // "My Header"
    console.log(this.section?.nativeElement.textContent); // "My section content"
  }
}
