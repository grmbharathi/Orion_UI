import { formatDate } from '@angular/common';
import { Component, EventEmitter, Input, OnInit,Output,SimpleChange } from '@angular/core';
import { SeriesClickEvent } from '@progress/kendo-angular-charts';
import { take } from 'rxjs/operators';
import { DashboardService } from 'src/app/dashboard/dashboard.service';

@Component({
  selector: 'app-diesel-consumption-bowser-widget',
  templateUrl: './diesel-consumption-bowser-widget.component.html',
  styleUrls: ['./diesel-consumption-bowser-widget.component.scss']
})
export class DieselConsumptionBowserWidgetComponent implements OnInit {
  
  @Input()
  public id!: any;
  @Input()
  public fromDate!: any;
  @Input()
  public toDate!: any;

  @Input()
  public stations!: string[];

  @Input()
  public equipmentTypes!: string[];
  @Input()
  public materials!: string[];

  @Output() onDrillDown = new EventEmitter<string>();

  public isOverSeries:boolean = false;
  public data:any;
  public categories = [];
  public seriesData = [];
  public series:any[]=[];
  siteId: any = "null";
  constructor(private dashboardService:DashboardService) { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChange) {
      this.fetchDieselConsumptionBowserDetails(
        this.id,
      formatDate(this.fromDate, 'yyyy-MM-dd', 'en_US'),
      formatDate(this.toDate, 'yyyy-MM-dd', 'en_US')
      );
  }

  valueAxisLabel(e:any) {
    if(e.index%2===1) return "";
    const decimals =e.value>10000||e.value==0? 0: 2
    return (e.value/1000).toFixed(decimals) +"";

  };

  seriesLabel(e:any){
    return (e.value/1000).toFixed(2) + "";
  }
  onSeriesClick(e:SeriesClickEvent){
    e.originalEvent.preventDefault();
    console.log(e.dataItem);
    this.onDrillDown.emit(e.dataItem.label2);
  }
  private fetchDieselConsumptionBowserDetails(siteId:any,fromDate:any, toDate:any){
    const selectedStationNames = this.stations.map((ele:any)=>ele.name);

    this.dashboardService.fetchDieselConsumptionBowserWise(
      siteId,
      this.equipmentTypes,
      this.materials,
      fromDate, 
      toDate
      ).pipe(take(1))
    .subscribe(res=>{
      console.log("<<<<<<<", res);
      res = res.map(ele=>{

        const color = selectedStationNames.includes(ele.label) 
        || selectedStationNames.includes('All')? '#8E278F':'lightgray'
        return {...ele, ...{color:color}}
      })
      this.data  = res;
      this.series = this.dashboardService.transformData(res);
      this.categories = this.series[0].categories;
      this.seriesData = this.series[0].series;     
      this.series = res;
    });
  }

}