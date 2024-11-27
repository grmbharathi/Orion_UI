import {ComponentFixture, TestBed} from '@angular/core/testing';

import {BowserListComponent} from './bowser-list.component';

describe('BowserListComponent', () => {
  let component: BowserListComponent;
  let fixture: ComponentFixture<BowserListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BowserListComponent]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BowserListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
