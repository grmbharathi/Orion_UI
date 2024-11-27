import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RfidDashboardComponent } from './rfid-dashboard.component';

describe('RfidDashboardComponent', () => {
  let component: RfidDashboardComponent;
  let fixture: ComponentFixture<RfidDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RfidDashboardComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RfidDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
