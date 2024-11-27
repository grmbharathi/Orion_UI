import { Component,Input, OnInit ,SimpleChange} from '@angular/core';
import { take } from 'rxjs/operators';
import { DashboardService } from '../../dashboard.service';

@Component({
  selector: 'app-diesel-consumption-analysis-summary-widget',
  templateUrl: './diesel-consumption-analysis-summary-widget.component.html',
  styleUrls: ['./diesel-consumption-analysis-summary-widget.component.scss']
})
export class DieselConsumptionAnalysisSummaryWidgetComponent implements OnInit {

  @Input()
  public id!: any;
  @Input()
  public fromDate!: any;
  @Input()
  public toDate!: any;

  summaryData: any;
  siteId: any = "null";

  constructor(private dashboardService: DashboardService) { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChange) {
    if (this.id == "All" || this.id == undefined) {
      this.siteId = null;
      this.fetchSummaryDetails(this.siteId,this.fromDate, this.toDate);
    }
    else {
      this.siteId = this.id;
      this.fetchSummaryDetails(this.siteId,this.fromDate, this.toDate);
    }
  }

  private fetchSummaryDetails(siteId:any,fromDate:any, toDate:any){
    this.dashboardService.getSummaryData(this.siteId,this.fromDate, this.toDate).pipe(take(1)).subscribe(res => {
      this.summaryData = res;
      console.log(this.summaryData);
    }, err => {
      console.log(err);
    })
  }
}
