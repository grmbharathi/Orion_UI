import {ComponentFixture, TestBed} from '@angular/core/testing';

import {AddBowserComponent} from './add-bowser.component';

describe('AddBowserComponent', () => {
  let component: AddBowserComponent;
  let fixture: ComponentFixture<AddBowserComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddBowserComponent]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddBowserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
