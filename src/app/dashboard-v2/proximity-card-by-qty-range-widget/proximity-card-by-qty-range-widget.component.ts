import { formatDate } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output, SimpleChange } from '@angular/core';
import { take } from 'rxjs/operators';
import { DashboardService } from 'src/app/dashboard/dashboard.service';

@Component({
  selector: 'app-proximity-card-by-qty-range-widget',
  templateUrl: './proximity-card-by-qty-range-widget.component.html',
  styleUrls: ['./proximity-card-by-qty-range-widget.component.scss']
})
export class ProximityCardByQtyRangeWidgetComponent implements OnInit {

  @Input()
  open:boolean = false;

  @Output() 
  openChange:EventEmitter<any> = new EventEmitter;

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

  public result:any;
  public data:any={};
  public categories = [];
  public seriesData = [];
  public series:any[]=[{
    name:"",
    data:  []
  }];
  
  @Output()
  public onSelect = new EventEmitter<number>();

  constructor(private dashboardService:DashboardService) { }

  ngOnInit(): void {
  }
  ngOnChanges(changes: SimpleChange) {
    console.log(changes);
      this.fetchData(this.id?this.id:'',this.fromDate, this.toDate);
  }

  fetchData(siteId:any,fromDate:any, toDate:any){
    this.dashboardService.fetchProximityCardConsumption(
      siteId,
      this.stations,
      this.equipmentTypes,
      this.materials,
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
  valueAxisLabel(e:any) {
    const decimals =e.value>1000||e.value==0? 0: 2
    return (e.value/1000).toFixed(decimals) +"";
  };
  seriesLabel(e:any){
    return (e.value/1000).toFixed(2) + "( Count="+ e.dataItem.value2 +")";
  }

   onSeriesClick(layoutId:number){
        console.log('on series click',layoutId);
        this.onSelect.emit(layoutId);
     }
    
    

  onCancel(){
    this.open=false;
    this.openChange.emit(this.open);
  }
  

}
