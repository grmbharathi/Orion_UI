import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RfidForApprovalTableWidgetComponent } from './rfid-for-approval-table-widget.component';

describe('RfidForApprovalTableWidgetComponent', () => {
  let component: RfidForApprovalTableWidgetComponent;
  let fixture: ComponentFixture<RfidForApprovalTableWidgetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RfidForApprovalTableWidgetComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RfidForApprovalTableWidgetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
