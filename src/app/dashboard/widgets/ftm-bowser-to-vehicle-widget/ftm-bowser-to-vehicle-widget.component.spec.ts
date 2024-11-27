import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FtmBowserToVehicleWidgetComponent } from './ftm-bowser-to-vehicle-widget.component';

describe('FtmBowserToVehicleWidgetComponent', () => {
  let component: FtmBowserToVehicleWidgetComponent;
  let fixture: ComponentFixture<FtmBowserToVehicleWidgetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FtmBowserToVehicleWidgetComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FtmBowserToVehicleWidgetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
