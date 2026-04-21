import { ComponentFixture, TestBed, waitForAsync as  } from '@angular/core/testing';

import { CodedReportComponent } from './coded-report.component';

describe('CodedReportComponent', () => {
  let component: CodedReportComponent;
  let fixture: ComponentFixture<CodedReportComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ CodedReportComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CodedReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
