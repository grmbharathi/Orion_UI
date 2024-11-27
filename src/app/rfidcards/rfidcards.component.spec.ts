import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RFIDCardsComponent } from './rfidcards.component';

describe('RFIDCardsComponent', () => {
  let component: RFIDCardsComponent;
  let fixture: ComponentFixture<RFIDCardsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RFIDCardsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RFIDCardsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
