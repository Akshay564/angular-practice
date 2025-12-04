import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfileReactive } from './profile-reactive';

describe('ProfileReactive', () => {
  let component: ProfileReactive;
  let fixture: ComponentFixture<ProfileReactive>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfileReactive]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProfileReactive);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
