import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TerminalSelectionComponent } from './terminal-selection.component';

describe('TerminalSelectionComponent', () => {
  let component: TerminalSelectionComponent;
  let fixture: ComponentFixture<TerminalSelectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TerminalSelectionComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TerminalSelectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
