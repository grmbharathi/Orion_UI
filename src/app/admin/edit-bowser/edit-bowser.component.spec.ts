import {ComponentFixture, TestBed} from '@angular/core/testing';

import {EditBowserComponent} from './edit-bowser.component';

describe('EditBowserComponent', () => {
  let component: EditBowserComponent;
  let fixture: ComponentFixture<EditBowserComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EditBowserComponent]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditBowserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
