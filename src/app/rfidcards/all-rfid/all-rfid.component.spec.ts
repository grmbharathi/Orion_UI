import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllRfidComponent } from './all-rfid.component';

describe('AllRfidComponent', () => {
  let component: AllRfidComponent;
  let fixture: ComponentFixture<AllRfidComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AllRfidComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AllRfidComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
