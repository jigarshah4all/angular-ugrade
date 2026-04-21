import { ComponentFixture, TestBed, waitForAsync as  } from '@angular/core/testing';

import { GeoPhysicalIndexLogComponent } from '@components/BoreholeAccession/GeoPhysical-Log-Index/GeoPhysical-Log-Index.component';

describe('BoreholeDocumentProcessingLogComponent', () => {
  let component: GeoPhysicalIndexLogComponent;
  let fixture: ComponentFixture<GeoPhysicalIndexLogComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ GeoPhysicalIndexLogComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GeoPhysicalIndexLogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
