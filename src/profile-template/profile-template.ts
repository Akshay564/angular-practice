import { CommonModule } from '@angular/common';
import { Component, Renderer2, ViewEncapsulation } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile-template.html',
  styleUrl: './profile-template.css',
  encapsulation: ViewEncapsulation.ShadowDom,
})
export class ProfileTemplate {
  handleSubmit(data: NgForm) {
    console.log(data.form.value);
  }
}
