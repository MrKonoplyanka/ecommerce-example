import { TestBed } from '@angular/core/testing';

import { GetOrders } from './get-orders';

describe('GetOrders', () => {
  let service: GetOrders;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GetOrders);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
