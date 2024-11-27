import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RfidForAuthorisationTableWidgetComponent } from './rfid-for-authorisation-table-widget.component';

describe('RfidForAuthorisationTableWidgetComponent', () => {
  let component: RfidForAuthorisationTableWidgetComponent;
  let fixture: ComponentFixture<RfidForAuthorisationTableWidgetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RfidForAuthorisationTableWidgetComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RfidForAuthorisationTableWidgetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
