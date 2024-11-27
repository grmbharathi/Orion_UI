import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RfidReconcilationWidgetComponent } from './rfid-reconcilation-widget.component';

describe('RfidReconcilationWidgetComponent', () => {
  let component: RfidReconcilationWidgetComponent;
  let fixture: ComponentFixture<RfidReconcilationWidgetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RfidReconcilationWidgetComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RfidReconcilationWidgetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
