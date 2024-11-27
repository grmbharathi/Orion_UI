import { formatDate } from '@angular/common';
import { Component, Input, OnInit, SimpleChange } from '@angular/core';
import { takeLast } from 'rxjs/operators';
import { DashboardService } from 'src/app/dashboard/dashboard.service';

@Component({
  selector: 'app-mtd-widget',
  templateUrl: './mtdwidget.component.html',
  styleUrls: ['./mtdwidget.component.scss']
})
export class MTDWidgetComponent implements OnInit {

  @Input()
  public id!: any;
  @Input()
  public fromDate!: any;
  @Input()
  public toDate!: any;

  public data:any
  constructor(private dashboardService:DashboardService) { }

  ngOnInit(): void {
  }
  ngOnChanges(changes: SimpleChange) {
    console.log(changes);
      this.fetchData(this.id?this.id:'',this.fromDate, this.toDate);
  }

  fetchData(siteId:any,fromDate:any, toDate:any){
    this.dashboardService.fetchTotalConsumption(
      siteId, [],[],[],
      formatDate(fromDate, 'yyyy-MM-dd', 'en_US'),
      formatDate(toDate, 'yyyy-MM-dd', 'en_US')

    )
    .pipe(takeLast(1))
    .subscribe(res=>{
      setTimeout(()=>{
        this.data = res; 
        console.log(res);
      });
    });
  }

}
