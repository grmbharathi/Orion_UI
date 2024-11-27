import { Component, Input, OnInit,SimpleChange } from '@angular/core';
import { AggregateValue, DashboardService, KendoMultiSeriesData } from '../../dashboard.service';
import { take } from 'rxjs/operators';
import { ValueAxisLabels } from '@progress/kendo-angular-charts';

@Component({
  selector: 'app-ftm-station-to-vehicle-widget',
  templateUrl: './ftm-station-to-vehicle-widget.component.html',
  styleUrls: ['./ftm-station-to-vehicle-widget.component.scss']
})
export class FtmStationToVehicleWidgetComponent implements OnInit {
  
  @Input()
  public id!: any;
  @Input()
  public fromDate!: any;
  @Input()
  public toDate!: any;

  public result:any;
  public categories = [];
  public seriesData = [];
  public series:any[]=[];
  siteId: any = "null";

    
  constructor(private dashboardService:DashboardService) { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChange) {
    if (this.id == "All" || this.id == undefined) {
      this.siteId = null;
      this.fetchStationToVehicleDayWiseData(this.siteId,this.fromDate, this.toDate);
    }
    else {
      this.siteId = this.id;
      this.fetchStationToVehicleDayWiseData(this.siteId,this.fromDate, this.toDate);
    }
  }

  private fetchStationToVehicleDayWiseData(siteId:any,fromDate:any, toDate:any){
    this.dashboardService.fetchStationToVehicleDayWiseDetails(siteId,this.fromDate, this.toDate).pipe(take(1))
    .subscribe(res=>{
      this.result  = this.dashboardService.transformData(res);
      this.categories = this.result[0].categories;
      this.seriesData = this.result[0].series;
      this.series  =[{
        data:  this.result[0].series
      }]   
    });
  }

}
