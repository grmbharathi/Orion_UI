import { formatDate } from '@angular/common';
import { Component, Input, OnInit, SimpleChange } from '@angular/core';
import { take } from 'rxjs/operators';
import { DashboardService } from 'src/app/dashboard/dashboard.service';

@Component({
  selector: 'app-assets-stats-widget',
  templateUrl: './assets-stats-widget.component.html',
  styleUrls: ['./assets-stats-widget.component.scss']
})
export class AssetsStatsWidgetComponent implements OnInit {

  @Input()
  public id!: any | undefined;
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

  public data:any
  public sparklineData:any[] = [];
  constructor(private dashboardService:DashboardService) { }

  ngOnInit(): void {
  }
  ngOnChanges(changes: SimpleChange) {
    console.log(changes);
      this.fetchData(this.id? this.id: '',this.fromDate, this.toDate);
      this.fetchDailyData(this.id? this.id:'',this.fromDate, this.toDate);
  }

  fetchData(siteId:any,fromDate:any, toDate:any){
    this.dashboardService.fetchTotalConsumption(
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
        console.log(res);
      });
    });
  }

  fetchDailyData(siteId:any,fromDate:any, toDate:any){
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
        this.sparklineData = res.map(item=>{
          return item.value1
        });
        console.log(res);
      });
    });
  }

}
