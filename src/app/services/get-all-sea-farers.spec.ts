import { TestBed } from '@angular/core/testing';

import { GetAllSeaFarers } from './get-all-sea-farers';

describe('GetAllSeaFarers', () => {
  let service: GetAllSeaFarers;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GetAllSeaFarers);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
