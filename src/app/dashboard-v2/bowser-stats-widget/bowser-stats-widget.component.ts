import { formatDate } from '@angular/common';
import { Component, Input, OnInit, SimpleChange } from '@angular/core';
import { take } from 'rxjs/operators';
import { DashboardService } from 'src/app/dashboard/dashboard.service';

@Component({
  selector: 'app-bowser-stats-widget',
  templateUrl: './bowser-stats-widget.component.html',
  styleUrls: ['./bowser-stats-widget.component.scss']
})
export class BowserStatsWidgetComponent implements OnInit {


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

  public data:any
  public sparklineData = [936, 968, 1025, 999, 998, 1014, 1017, 1010, 1010, 1007, 936, 968, 1025, 999, 998, 1014, 1017, 1010, 1010, 1007];
  constructor(private dashboardService:DashboardService) { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChange) {
    console.log(changes);
      this.fetchData(this.id,this.fromDate, this.toDate);
      this.fetchDailyData(this.id,this.fromDate, this.toDate);
  }

  fetchData(siteId:any,fromDate:any, toDate:any){
    this.dashboardService.fetchTotalDelivery(
      siteId,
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
    this.dashboardService.fetchDailyDelivery(
      siteId,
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
