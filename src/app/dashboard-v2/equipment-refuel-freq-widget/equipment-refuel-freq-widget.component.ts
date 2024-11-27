import { formatDate } from '@angular/common';
import { Component, Input, OnInit, SimpleChange } from '@angular/core';
import { take } from 'rxjs/operators';
import { AggregateValue, DashboardService } from 'src/app/dashboard/dashboard.service';

@Component({
  selector: 'app-equipment-refuel-freq-widget',
  templateUrl: './equipment-refuel-freq-widget.component.html',
  styleUrls: ['./equipment-refuel-freq-widget.component.scss']
})
export class EquipmentRefuelFreqWidgetComponent implements OnInit {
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

  public data: any;


  public result:any;
  public categories = [];
  public seriesData = [];
  public series:any[]=[{
    name:"",
    data:  []
  }];

  constructor(private dashboardService: DashboardService) { }
  ngOnInit(): void {
  }
  ngOnChanges(changes: SimpleChange) {
    this.fetchData(
      this.id == null ? '' : this.id,
      this.fromDate,
      this.toDate);

  }

  private fetchData(siteId: any, fromDate: any, toDate: any) {
    this.dashboardService.fetchEquipmentRefuelFrequency(
      siteId ? siteId : '', 'Excavator',
      formatDate(fromDate, 'yyyy-MM-dd', 'en_US'),
      formatDate(toDate, 'yyyy-MM-dd', 'en_US')

    )
      .pipe(take(1))
      .subscribe((res:AggregateValue[])=>{
        this.data = this.dashboardService.toSeriesDataForCardsBySiteAndMonth(res);
        
      });
  }


  valueAxisLabel(e:any) {
    return (e.value/1000).toFixed(0) + "";
  };

  seriesLabel(e:any){
    return (e.value/1000).toFixed(2) + "";
  }

}
