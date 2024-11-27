import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RfidReconcilationTableWidgetComponent } from './rfid-reconcilation-table-widget.component';

describe('RfidReconcilationTableWidgetComponent', () => {
  let component: RfidReconcilationTableWidgetComponent;
  let fixture: ComponentFixture<RfidReconcilationTableWidgetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RfidReconcilationTableWidgetComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RfidReconcilationTableWidgetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
