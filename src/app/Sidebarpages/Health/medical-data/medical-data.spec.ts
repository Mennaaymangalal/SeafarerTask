import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MedicalData } from './medical-data';

describe('MedicalData', () => {
  let component: MedicalData;
  let fixture: ComponentFixture<MedicalData>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MedicalData]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MedicalData);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
