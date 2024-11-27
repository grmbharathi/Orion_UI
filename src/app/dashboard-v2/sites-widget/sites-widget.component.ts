import { formatDate } from '@angular/common';
import { Component, Input, OnInit, SimpleChange } from '@angular/core';
import { take } from 'rxjs/operators';
import { DashboardService } from 'src/app/dashboard/dashboard.service';

@Component({
  selector: 'app-sites-widget',
  templateUrl: './sites-widget.component.html',
  styleUrls: ['./sites-widget.component.scss']
})
export class SitesWidgetComponent implements OnInit {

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

  public result:any;
  public data:any={};
  public categories = [];
  public seriesData = [];
  public series:any[]=[{
    name:"",
    data:  []
  }];
  siteId: any = "null";
  constructor(private dashboardService:DashboardService) { }

  ngOnInit(): void {
  }
  
  ngOnChanges(changes: SimpleChange) {
    console.log(changes);
    if ( this.id == undefined || this.id == "All" || this.id == "") {
      this.siteId = null;
      this.fetchDieselConsumptionDetails(
        this.siteId,
        this.fromDate, 
        this.toDate);
    }
    else {
      this.siteId = this.id;
      this.fetchDieselConsumptionDetails(this.siteId,this.fromDate, this.toDate);
    }
  }

  private fetchDieselConsumptionDetails(siteId:any,fromDate:any, toDate:any){
    this.dashboardService.fetchDieselConsumptionSiteWise(
      siteId,
      formatDate(fromDate, 'yyyy-MM-dd', 'en_US'),
      formatDate(toDate, 'yyyy-MM-dd', 'en_US')

    )
    .pipe(take(1))
    .subscribe(res=>{
      setTimeout(()=>{
        this.data = res;
        this.result  = this.dashboardService.transformData(res);
        this.categories = this.result[0].categories;
        this.seriesData = this.result[0].series;   
          
        this.series=[{
          name:"",
          data:  this.result[0].series
        }]  
      });
    });
  }
}

