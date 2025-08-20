import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SaveSeafarerRequest } from './save-seafarer-request';

describe('SaveSeafarerRequest', () => {
  let component: SaveSeafarerRequest;
  let fixture: ComponentFixture<SaveSeafarerRequest>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SaveSeafarerRequest]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SaveSeafarerRequest);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
