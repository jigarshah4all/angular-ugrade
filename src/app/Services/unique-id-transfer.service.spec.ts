import { TestBed, inject } from '@angular/core/testing';

import { UniqueIdTransferService } from './unique-id-transfer.service';

describe('UniqueIdTransferService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [UniqueIdTransferService]
    });
  });

  it('should be created', inject([UniqueIdTransferService], (service: UniqueIdTransferService) => {
    expect(service).toBeTruthy();
  }));
});
