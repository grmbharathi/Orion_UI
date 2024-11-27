import { ChangeDetectionStrategy, Component, Input, OnInit, SimpleChange } from '@angular/core';
import { AggregateValue, DashboardService, KendoMultiSeriesData } from '../../dashboard.service';
import { take } from 'rxjs/operators';

@Component({
  selector: 'app-diesel-consumption-terminal-vs-diesel-widget',
  templateUrl: './diesel-consumption-terminal-vs-diesel-widget.component.html',
  styleUrls: ['./diesel-consumption-terminal-vs-diesel-widget.component.scss']
})
export class DieselConsumptionTerminalVsDieselWidgetComponent implements OnInit {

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
      this.fetchDieselConsumptionDetails(this.siteId,this.fromDate, this.toDate);
    }
    else {
      this.siteId = this.id;
      this.fetchDieselConsumptionDetails(this.siteId,this.fromDate, this.toDate);
    }
  }
  valueAxisLabel(e:any) {
    return (e.value/1000).toFixed(0) +"";
  };

  seriesLabel(e:any){
    return (e.value/1000).toFixed(2) + "";
  }
  private fetchDieselConsumptionDetails(siteId:any,fromDate:any, toDate:any){
    this.dashboardService.fetchDieselConsumptionTerminalWise(siteId,this.fromDate, this.toDate).pipe(take(1))
    .subscribe(res=>{
      setTimeout(()=>{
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
