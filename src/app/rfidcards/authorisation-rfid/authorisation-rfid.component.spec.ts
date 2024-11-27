import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuthorisationRfidComponent } from './authorisation-rfid.component';

describe('AuthorisationRfidComponent', () => {
  let component: AuthorisationRfidComponent;
  let fixture: ComponentFixture<AuthorisationRfidComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AuthorisationRfidComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AuthorisationRfidComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
