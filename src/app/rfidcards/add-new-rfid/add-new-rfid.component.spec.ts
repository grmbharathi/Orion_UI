import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddNewRfidComponent } from './add-new-rfid.component';

describe('AddNewRfidComponent', () => {
  let component: AddNewRfidComponent;
  let fixture: ComponentFixture<AddNewRfidComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddNewRfidComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddNewRfidComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
