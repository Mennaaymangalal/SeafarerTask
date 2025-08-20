import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Vesseles } from './vesseles';

describe('Vesseles', () => {
  let component: Vesseles;
  let fixture: ComponentFixture<Vesseles>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Vesseles]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Vesseles);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
