import { ComponentFixture, TestBed, waitForAsync as  } from '@angular/core/testing';

import { BoreholeDocumentProcessingLogComponent } from './borehole-document-processing-log.component';

describe('BoreholeDocumentProcessingLogComponent', () => {
  let component: BoreholeDocumentProcessingLogComponent;
  let fixture: ComponentFixture<BoreholeDocumentProcessingLogComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ BoreholeDocumentProcessingLogComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BoreholeDocumentProcessingLogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
