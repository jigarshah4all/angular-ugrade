import { TestBed, inject } from '@angular/core/testing';

import { DataTransferServiceService } from './data-transfer-service.service';

describe('DataTransferServiceService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [DataTransferServiceService]
    });
  });

  it('should be created', inject([DataTransferServiceService], (service: DataTransferServiceService) => {
    expect(service).toBeTruthy();
  }));
});
