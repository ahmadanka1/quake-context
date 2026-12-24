import { TestBed } from '@angular/core/testing';

import { Quake } from './quake';

describe('Quake', () => {
  let service: Quake;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Quake);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
