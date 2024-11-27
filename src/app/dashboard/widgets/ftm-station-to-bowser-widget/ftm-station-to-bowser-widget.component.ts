import { Component, Input, OnInit,SimpleChange } from '@angular/core';
import { take } from 'rxjs/operators';
import { AggregateValue, DashboardService, KendoMultiSeriesData } from '../../dashboard.service';

@Component({
  selector: 'app-ftm-station-to-bowser-widget',
  templateUrl: './ftm-station-to-bowser-widget.component.html',
  styleUrls: ['./ftm-station-to-bowser-widget.component.scss']
})
export class FtmStationToBowserWidgetComponent implements OnInit {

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

  // public series: any[] = [{
  //   name: 'Bowser-1',
  //   data: [123, 276, 310, 212, 240, 156, 98]
  // }, {
  //   name: 'Bowser-2',
  //   data: [165, 210, 287, 144, 190, 167, 212]
  // }, {
  //   name: 'Bowser-3',
  //   data: [56, 140, 195, 46, 123, 78, 95]
  // }, {
  //   name: 'Bowser-4',
  //   data: [56, 140, 195, 46, 123, 78, 95]
  // }];
  
  // public categories: any[] = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];
  
  gData:KendoMultiSeriesData = {
    categories:[],
    seriesData:[]
  };
  
  constructor(private dashboardService:DashboardService) { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChange) {
    if (this.id == "All" || this.id == undefined) {
      this.siteId = null;
      this.fetchFTMStationToBowserData(this.siteId,this.fromDate, this.toDate);
    }
    else {
      this.siteId = this.id;
      this.fetchFTMStationToBowserData(this.siteId,this.fromDate, this.toDate);
    }
  }


  private fetchFTMStationToBowserData(siteId:any,fromDate:any, toDate:any){
    this.dashboardService.fetchFTMStationToBowserDetails(siteId,this.fromDate, this.toDate).pipe(take(1))
    .subscribe(res=>{
      let data:AggregateValue[]=res;
      this.gData = this.dashboardService.toSeriesDataForCardsBySiteAndMonth(data);
      // this.result  = this.dashboardService.transformData(res);
      // this.categories = this.result[0].categories;
      // this.seriesData = this.result[0].series;     
      // this.series.push({
      //   data:  this.result[0].series
      // })   
    });
  }
}
