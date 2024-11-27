import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApprovedRfidComponent } from './approved-rfid.component';

describe('ApprovedRfidComponent', () => {
  let component: ApprovedRfidComponent;
  let fixture: ComponentFixture<ApprovedRfidComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ApprovedRfidComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ApprovedRfidComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
