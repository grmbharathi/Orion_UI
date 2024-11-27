import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApprovalRfidListComponent } from './approval-rfid-list.component';

describe('ApprovalRfidListComponent', () => {
  let component: ApprovalRfidListComponent;
  let fixture: ComponentFixture<ApprovalRfidListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ApprovalRfidListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ApprovalRfidListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
