import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';

import { Tab2Page } from './tab2.page';

describe('Tab2Page', () => {
  let component: Tab2Page;
  let fixture: ComponentFixture<Tab2Page>;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    fixture = TestBed.createComponent(Tab2Page);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('loads and flattens doctors by state', () => {
    let doctors: { state: string; name: string }[] = [];
    component.doctors$.subscribe((result) => (doctors = result));

    TestBed.inject(HttpTestingController)
      .expectOne('assets/data/doctors.json')
      .flush({
        Items: [{ State: 'CA', Doctors: ['Name 1', 'Name 2'] }],
      });

    expect(doctors).toEqual([
      { state: 'CA', name: 'Name 1' },
      { state: 'CA', name: 'Name 2' },
    ]);
  });
});
