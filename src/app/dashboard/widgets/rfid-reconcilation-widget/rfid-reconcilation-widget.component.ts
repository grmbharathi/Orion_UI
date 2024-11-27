import { Component, Input, OnInit,SimpleChange } from '@angular/core';
import { take } from 'rxjs/operators';
import { AggregateValue, DashboardService, KendoMultiSeriesData, KendoSeriesData } from '../../dashboard.service';

@Component({
  selector: 'app-rfid-reconcilation-widget',
  templateUrl: './rfid-reconcilation-widget.component.html',
  styleUrls: ['./rfid-reconcilation-widget.component.scss']
})


export class RfidReconcilationWidgetComponent1 implements OnInit {

  @Input()
  public id!: any;
  @Input()
  public fromDate!: any;
  @Input()
  public toDate!: any;

  /*
  public series: any[] = [{
    name: 'Site-1',
    data: [123, 276, 310, 212, 240, 156, 98]
  }, {
    name: 'Site-2',
    data: [165, 210, 287, 144, 190, 167, 212]
  }, {
    name: 'Site-3',
    data: [56, 140, 195, 46, 123, 78, 95]
  }];
  categories:any[] = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];
  */
  siteId: any = "null";
  gData:KendoMultiSeriesData = {
    categories:[],
    seriesData:[]
  };

  constructor(
    private dashboardService:DashboardService
  ) { }

  ngOnInit(): void {

  }

  ngOnChanges(changes: SimpleChange) {
    if (this.id == "All" || this.id == undefined) {
      this.siteId = null;
      this.fetchCardBySiteAndMonthDetails(this.siteId,this.fromDate, this.toDate);
    }
    else {
      this.siteId = this.id;
      this.fetchCardBySiteAndMonthDetails(this.siteId,this.fromDate, this.toDate);
    }
  }

  private fetchCardBySiteAndMonthDetails(siteId:any,fromDate:any, toDate:any){
    this.dashboardService.fetchCardsBySiteAndMonth(this.siteId,this.fromDate, this.toDate).pipe(take(1))
    .subscribe(res=>{
      let data:AggregateValue[]=res;
      this.gData = this.dashboardService.toSeriesDataForCardsBySiteAndMonth(data);
    });
  }
}
