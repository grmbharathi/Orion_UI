import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FtmStationToVehicleWidgetComponent } from './ftm-station-to-vehicle-widget.component';

describe('FtmStationToVehicleWidgetComponent', () => {
  let component: FtmStationToVehicleWidgetComponent;
  let fixture: ComponentFixture<FtmStationToVehicleWidgetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FtmStationToVehicleWidgetComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FtmStationToVehicleWidgetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
