import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewBowserComponent } from './view-bowser.component';

describe('ViewBowserComponent', () => {
  let component: ViewBowserComponent;
  let fixture: ComponentFixture<ViewBowserComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewBowserComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewBowserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
