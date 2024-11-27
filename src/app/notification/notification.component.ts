import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { PageChangeEvent } from "@progress/kendo-angular-pager";
import { DashboardService } from '../dashboard/dashboard.service';
import { take } from 'rxjs/operators';

@Component({
  selector: 'app-notification',
  templateUrl: './notification.component.html',
  styleUrls: ['./notification.component.scss']
})
export class NotificationComponent implements OnInit {

  public loading: boolean = false;

  data: any = [];
  isNotification:boolean=false;
  id:any = [];

  @Output()
  closeNotificationDlg = new EventEmitter();

  public pageSize = 10;
  public skip = 0;
  public total : any;
  

  constructor(
    private dashboardService: DashboardService
  ) { }

  ngOnInit(): void {
    this.fetchNotificationDetails(this.pageSize,this.skip);
    this.id = setInterval(() => {
      this.fetchNotificationDetails(this.pageSize,this.skip);
    },10000);
  }

  ngOnDestroy() {
    if (this.id) {
      clearInterval(this.id);
    }
  }
  
  fetchNotificationDetails(size:any,page:any): void {
    this.loading = true;

    this.dashboardService.getNotificationDetails(this.pageSize,this.skip).pipe(take(1)).subscribe(res => {
      
      this.isNotification=false;
      this.data = res.content;
      this.loading = false;

      if (res.content.length == 0) {
        this.isNotification=true;
      }
      this.total = res.page.totalElements;
    }, err => {
      console.log(err);
    })
  }

  public onPageChange(e: PageChangeEvent): void {
    this.skip = e.skip;
    this.pageSize = e.take;
    this.fetchNotificationDetails(this.pageSize,this.skip);
  }

  closeNotification(){
    this.closeNotificationDlg.emit(false);
  }
}
