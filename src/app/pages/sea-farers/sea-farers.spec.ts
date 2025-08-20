import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SeaFarers } from './sea-farers';

describe('SeaFarers', () => {
  let component: SeaFarers;
  let fixture: ComponentFixture<SeaFarers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SeaFarers]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SeaFarers);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
