import { TestBed } from '@angular/core/testing';
import { CalendarStorageService } from './calendar-storage-service';

describe('CalendarStorageService', () => {
  let service: CalendarStorageService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CalendarStorageService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
