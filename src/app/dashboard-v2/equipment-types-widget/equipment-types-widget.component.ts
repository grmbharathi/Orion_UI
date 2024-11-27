import { formatDate } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output, SimpleChange } from '@angular/core';
import { LegendItemClickEvent, SeriesClickEvent } from '@progress/kendo-angular-charts';
import { take } from 'rxjs/operators';
import { DashboardService } from 'src/app/dashboard/dashboard.service';
import { sortBy, } from 'lodash';

@Component({
  selector: 'app-equipment-types-widget',
  templateUrl: './equipment-types-widget.component.html',
  styleUrls: ['./equipment-types-widget.component.scss']
})
export class EquipmentTypesWidgetComponent implements OnInit {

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

  @Input()
  public stations: any ;

  public colors = ['#2f4f4f', '#a0522d', '#228b22', '#191970', '#ff0000', '#ffa500', '#ffff00', '#00ff00', '#00bfff', '#0000ff', '#ff00ff', '#dda0dd', '#7fffd4', '#42d4f4', '#ffdead', '#2f4f4f']
  private types = sortBy([
    "All",
    "Tipper", 
    "Excavator",
    "Loader",
    "Dozer",
    "Drill",
    "Grader",
    "Water Sprinkler",
    "Surface Miner",
    "Diesel Tanker",
    "DG",
    "Maintenance Van",
    "Light Tower",
    "Water Pump"
  ]);
  @Output() onDrillDown = new EventEmitter<string>();

  public result:any;
  public data:any={};
  public categories = [];
  public seriesData = [];
  public series:any[]=[{
    name:"",
    data:  []
  }];
  siteId: any = "null";

  public total=0;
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
    this.dashboardService.fetchEquipmentTypeConsumption(
      siteId?siteId:'',
      this.stations,
      this.equipmentTypes,
      this.materials,
      formatDate(fromDate, 'yyyy-MM-dd', 'en_US'),
      formatDate(toDate, 'yyyy-MM-dd', 'en_US')

    )
    .pipe(take(1))
    .subscribe((res:any)=>{
      setTimeout(()=>{
        this.data = res;
        
        this.result  = this.dashboardService.transformData(res);
        this.categories = this.result[0].categories;
        this.seriesData = this.result[0].series;
        this.series=[{
          name:"",
          data:  this.result[0].series
        }]
        
        this.total = this.seriesData.reduce(
          (accumulator, currentValue) => accumulator + currentValue*1,
        0);
        if(this.total>0){
          this.data = this.data.map((item:any)=>{
            const avg = (item.value1*100/this.total).toFixed(2)
            const typeIndex = this.types.findIndex((ele)=>item.label===ele);
            const color = this.colors[typeIndex];
            return {...item, avg, color}
          }); 
        }
      });
    });
  }
  valueAxisLabel(e:any) {
    return (e.value/1000).toFixed(0) ;
  };

  onSeriesClick(e:SeriesClickEvent){
    e.originalEvent.preventDefault();
    console.log(e.dataItem.label);
    this.onDrillDown.emit(e.dataItem.label);
  }
  onLegentItemClick(e:LegendItemClickEvent){
    e.preventDefault();
    console.log(e.text);
    this.onDrillDown.emit(e.text);
  
  }  

  seriesLabel(e:any){
    return (e.value/1000).toFixed(2) + " (" + e.dataItem.avg +"%)";
  }

}

