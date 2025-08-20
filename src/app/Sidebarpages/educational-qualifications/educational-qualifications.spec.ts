import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EducationalQualifications } from './educational-qualifications';

describe('EducationalQualifications', () => {
  let component: EducationalQualifications;
  let fixture: ComponentFixture<EducationalQualifications>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EducationalQualifications]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EducationalQualifications);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
