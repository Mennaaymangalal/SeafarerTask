import { TestBed } from '@angular/core/testing';

import { SaveSeafarerRequest } from './save-seafarer-request';

describe('SaveSeafarerRequest', () => {
  let service: SaveSeafarerRequest;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SaveSeafarerRequest);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
