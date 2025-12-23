import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MediaFilter } from './media-filter';

describe('MediaFilter', () => {
  let component: MediaFilter;
  let fixture: ComponentFixture<MediaFilter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MediaFilter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MediaFilter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
