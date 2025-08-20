import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LanguagesKnown } from './languages-known';

describe('LanguagesKnown', () => {
  let component: LanguagesKnown;
  let fixture: ComponentFixture<LanguagesKnown>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LanguagesKnown]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LanguagesKnown);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
