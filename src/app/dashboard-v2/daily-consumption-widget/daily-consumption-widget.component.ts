import { formatDate } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output, SimpleChange } from '@angular/core';
import { NavigatorFilterEvent, PlotBand } from '@progress/kendo-angular-charts';
import { take } from 'rxjs/operators';
import { DashboardService } from 'src/app/dashboard/dashboard.service';
import { mean  } from 'lodash';
import * as moment from 'moment';

@Component({
  selector: 'app-daily-consumption-widget',
  templateUrl: './daily-consumption-widget.component.html',
  styleUrls: ['./daily-consumption-widget.component.scss']
})
export class DailyConsumptionWidgetComponent implements OnInit {
  public data:Array<any> = [];
  public navData:Array<any>=[];

  @Input()
  public id!: any;
  @Input()
  public fromDate: any = new Date("2009/02/05");
  @Input()
  public toDate: any = new Date();
  @Input()
  public equipmentTypes!: string[];
  @Input()
  public materials!: string[];
  @Input()
  public stations: any ;

  @Output() dateChanged = new EventEmitter<{from:Date, to:Date}>();

  public valuePlotBand:PlotBand[] = [
    {
      from: 22000,
      to: 22050,
      color: 'red',
      label:{
        text:"Avg",
        position:"top",
      }
    },
  ];

  constructor(private dashboardService: DashboardService) {
  
   this.data = [
    {date:"2023-01-01", value:100},
    {date:"2023-10-01", value:200}
   ]
  }

  ngOnChanges(changes: SimpleChange) {
      // this.fetchNavData();
      this.fetchData(this.id, this.fromDate, this.toDate);
  }
  
  public onNavigatorFilter(e: NavigatorFilterEvent): void {
    console.log("onNavigatorFilter>>>", e);
    this.dateChanged.emit({
      from: moment(e.from).add(1,'d').toDate(), 
      to: moment(e.to).subtract(1,'d').toDate()});
  }
  fetchData(siteId:any,fromDate:any, toDate:any){
    this.dashboardService.fetchDailyConsumption(
      siteId || '',
      this.stations,
      this.equipmentTypes,
      this.materials,
      formatDate(fromDate, 'yyyy-MM-dd', 'en_US'),
      formatDate(toDate, 'yyyy-MM-dd', 'en_US')
    )
    .pipe(take(1))
    .subscribe(res=>{
      setTimeout(()=>{
        this.data = res.map(item=>{
          return {"date":item.label, "value": item.value1}
        });
        const avgValue = mean(this.data.map(item=>parseFloat(item.value)));
        this.valuePlotBand = [{
          from: avgValue, 
          to:(avgValue+500),
          color: 'red',
          label:{
            text:"Avg="+(avgValue/1000).toFixed(0) + "KL",
            position:"bottom",
            align:"right",
            margin:60
          }
        }]
        console.log(avgValue);
        console.log(this.valuePlotBand);
      });
    });
  }
  fetchNavData(){
    this.dashboardService.fetchDailyConsumption(
      this.id || '',
      this.stations,
      this.equipmentTypes,
      this.materials,
      formatDate(moment(this.toDate).add(-2,"year").toDate(), 'yyyy-MM-dd', 'en_US'),
      formatDate(this.toDate, 'yyyy-MM-dd', 'en_US')
    )
    .pipe(take(1))
    .subscribe(res=>{
      this.navData = res.map(item=>{
        return {"date":item.label, "value": item.value1}
      });
    })
  }
  
  ngOnInit(): void {
    console.log("ngOnInit>>>>>>>>>>>", this.fromDate, this.toDate);
  }
  valueAxisLabel(e:any) {
    return (e.value/1000).toFixed(0) + "";
  };

  seriesLabel(e:any){
    return (e.value/1000).toFixed(2) + "";
  }

}
