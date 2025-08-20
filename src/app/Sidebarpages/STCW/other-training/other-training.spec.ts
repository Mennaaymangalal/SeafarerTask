import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OtherTraining } from './other-training';

describe('OtherTraining', () => {
  let component: OtherTraining;
  let fixture: ComponentFixture<OtherTraining>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OtherTraining]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OtherTraining);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
