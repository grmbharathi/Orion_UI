import { formatDate } from '@angular/common';
import { Component, Input, OnInit, SimpleChange } from '@angular/core';
import { take } from 'rxjs/operators';
import { AggregateValue, DashboardService, KendoMultiSeriesData } from 'src/app/dashboard/dashboard.service';

@Component({
  selector: 'app-sites-months-widget',
  templateUrl: './sites-months-widget.component.html',
  styleUrls: ['./sites-months-widget.component.scss']
})
export class SitesMonthsWidgetComponent implements OnInit {

  @Input()
  public id!: any;
  @Input()
  public fromDate!: any;
  @Input()
  public toDate!: any;
  @Input()
  public equipmentTypes!: string[];
  @Input()
  public materials!: string[];

  gData:KendoMultiSeriesData = {
    categories:[],
    seriesData:[]
  };
  public lableProps = {visible:true}
  
  constructor(private dashboardService:DashboardService) { }
 
  ngOnInit(): void {
    console.log(">>>>>>>>",this.toDate);

  }

  ngOnChanges(changes: SimpleChange) {
    console.log(">>>>>>>>",this.toDate);
    let siteId = (this.id == "All" || this.id == undefined)? "": this.id
      this.fetchDieselConsumptionSiteMonth(
        siteId, 
        formatDate(this.toDate, 'yyyy-MM-dd', 'en_US')
        );
  }
  valueAxisLabel(e:any) {
    return (e.value/1000).toFixed(0) + "";
  };

  seriesLabel(e:any){
    return (e.value/1000).toFixed(2) + "";
  }
  fetchDieselConsumptionSiteMonth(siteId:string, toDate:string){
    this.dashboardService.fetchDieselConsumptionSiteMonthWise(
      siteId, 
      this.equipmentTypes,
      this.materials,
      toDate).pipe(take(1))
    .subscribe((res:AggregateValue[])=>{
      this.gData = this.dashboardService.toSeriesDataForCardsBySiteAndMonth(res);
      
    });
  }

}
