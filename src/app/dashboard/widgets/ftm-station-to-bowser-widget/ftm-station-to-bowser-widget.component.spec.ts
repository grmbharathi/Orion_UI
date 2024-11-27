import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FtmStationToBowserWidgetComponent } from './ftm-station-to-bowser-widget.component';

describe('FtmStationToBowserWidgetComponent', () => {
  let component: FtmStationToBowserWidgetComponent;
  let fixture: ComponentFixture<FtmStationToBowserWidgetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FtmStationToBowserWidgetComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FtmStationToBowserWidgetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
