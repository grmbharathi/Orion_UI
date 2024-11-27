import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RejectedRfidComponent } from './rejected-rfid.component';

describe('RejectedRfidComponent', () => {
  let component: RejectedRfidComponent;
  let fixture: ComponentFixture<RejectedRfidComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RejectedRfidComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RejectedRfidComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
