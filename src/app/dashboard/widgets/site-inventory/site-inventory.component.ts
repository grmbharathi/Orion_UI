import { Component, Input, OnInit, SimpleChange } from '@angular/core';
import { DashboardService } from '../../dashboard.service';
import { take } from 'rxjs/operators';

@Component({
  selector: 'app-site-inventory',
  templateUrl: './site-inventory.component.html',
  styleUrls: ['./site-inventory.component.scss']
})
export class SiteInventoryComponent implements OnInit {

  @Input()
  public id!: any;
  @Input()
  public fromDate!: any;
  @Input()
  public toDate!: any;
  data:any[]=[
  ]
  constructor(private dashboardService: DashboardService) { }

 
  ngOnInit(): void {
  }
  ngOnChanges(changes: SimpleChange) {
    console.log(">>>>>>>>",this.toDate);
    let siteId = (this.id == "All" || this.id == undefined)? "": this.id
      this.fetchData(siteId, this.fromDate, this.toDate);
  }
  fetchData(siteId:string, fromDate:string, toDate:string){
    this.dashboardService.getSiteRFIDInevntory(siteId).pipe(take(1))
    .subscribe((res:any[])=>{
      console.log(res);
      this.data = res;
    });
  }

}
