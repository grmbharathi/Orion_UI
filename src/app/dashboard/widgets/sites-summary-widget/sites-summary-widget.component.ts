import { Component, Input, OnInit, SimpleChange } from '@angular/core';
import { take } from 'rxjs/operators';
import { DashboardService } from '../../dashboard.service';

@Component({
  selector: 'app-sites-summary-widget',
  templateUrl: './sites-summary-widget.component.html',
  styleUrls: ['./sites-summary-widget.component.scss']
})
export class SitesSummaryWidgetComponent implements OnInit {

  @Input()
  public id!: any;
  @Input()
  public fromDate!: any;
  @Input()
  public toDate!: any;

  constructor(private dashboardService: DashboardService) { }
  data:any[]=[
    { siteName:"RA Mines", 
      stationToAssets:431115.1, 
      bowsersToAssets:1787555.22, 
      stationToBowsers:1654186, 
      bowsersToBowsers:79854.77, 
      totalConsumpton:2218670.32
    },
    { siteName:"Kayad Mines", 
      stationToAssets:124346.48, 
      bowsersToAssets:67601.1, 
      stationToBowsers:68888.91, 
      bowsersToBowsers:0, 
      totalConsumpton:191947.58
    },
    { siteName:"RD Mines", 
      stationToAssets:29410.57, 
      bowsersToAssets:295509.9, 
      stationToBowsers:293695.31, 
      bowsersToBowsers:0, 
      totalConsumpton:324920.47
    },
    { siteName:"SK Mines", 
      stationToAssets:270174.9, 
      bowsersToAssets:792195.12, 
      stationToBowsers:793443.7, 
      bowsersToBowsers:273.8, 
      totalConsumpton:1062370.02
    },
    { siteName:"Zawar Mines", 
      stationToAssets:1140283.11, 
      bowsersToAssets:901453.65, 
      stationToBowsers:902643.3, 
      bowsersToBowsers:0, 
      totalConsumpton:2041736.76
    },
  ]
  ngOnInit(): void {
  }
  ngOnChanges(changes: SimpleChange) {
    console.log(">>>>>>>>",this.toDate);
    let siteId = (this.id == "All" || this.id == undefined)? "": this.id
      this.fetchData(siteId, this.fromDate, this.toDate);
  }
  fetchData(siteId:string, fromDate:string, toDate:string){
    this.dashboardService.fetchSiteStats(siteId, fromDate, toDate).pipe(take(1))
    .subscribe((res:any[])=>{
      this.data = res;
    });
  }

}
