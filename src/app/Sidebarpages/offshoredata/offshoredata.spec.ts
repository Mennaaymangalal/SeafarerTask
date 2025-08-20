import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Offshoredata } from './offshoredata';

describe('Offshoredata', () => {
  let component: Offshoredata;
  let fixture: ComponentFixture<Offshoredata>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Offshoredata]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Offshoredata);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
