import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreJoining } from './pre-joining';

describe('PreJoining', () => {
  let component: PreJoining;
  let fixture: ComponentFixture<PreJoining>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PreJoining]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PreJoining);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
