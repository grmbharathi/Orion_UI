import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RfidActionsComponent } from './rfid-actions.component';

describe('RfidActionsComponent', () => {
  let component: RfidActionsComponent;
  let fixture: ComponentFixture<RfidActionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RfidActionsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RfidActionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
