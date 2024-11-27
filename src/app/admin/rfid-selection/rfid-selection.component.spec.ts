import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RfidSelectionComponent } from './rfid-selection.component';

describe('RfidSelectionComponent', () => {
  let component: RfidSelectionComponent;
  let fixture: ComponentFixture<RfidSelectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RfidSelectionComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RfidSelectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
