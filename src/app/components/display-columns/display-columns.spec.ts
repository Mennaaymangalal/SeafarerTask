import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DisplayColumns } from './display-columns';

describe('DisplayColumns', () => {
  let component: DisplayColumns;
  let fixture: ComponentFixture<DisplayColumns>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DisplayColumns]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DisplayColumns);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
