import { TestBed } from '@angular/core/testing';

import { SmallBus } from './small-bus';

describe('SmallBus', () => {
  let service: SmallBus;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SmallBus);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
