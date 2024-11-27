import { formatDate } from '@angular/common';
import { Component, Input, OnInit, SimpleChange } from '@angular/core';
import { SeriesPoint } from '@progress/kendo-angular-charts';
import { take } from 'rxjs/operators';
import { DashboardService } from 'src/app/dashboard/dashboard.service';
import { interpolateYlOrRd } from "d3-scale-chromatic";

@Component({
  selector: 'app-assets-rank-widget',
  templateUrl: './assets-rank-widget.component.html',
  styleUrls: ['./assets-rank-widget.component.scss']
})
export class AssetsRankWidgetComponent implements OnInit {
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
  public stations!: any[];

  public data:any = [
    {
      label: "Tipper",
      label1: "APR-23",
      value: 100
    },
    {
      label: "Tipper",
      label1: "MAY-23",
      value: 150
    },
    {
      label: "Tipper",
      label1: "JUL-23",
      value: 105
    },
    {
      label: "Excavator",
      label1: "APR-23",
      value: 100
    },
    {
      label: "Excavator",
      label1: "MAY-23",
      value: 150
    },
    {
      label: "Excavator",
      label1: "JUL-23",
      value: 105
    },
    {
      label: "DG",
      label1: "APR-23",
      value: 100
    },
    {
      label: "DG",
      label1: "MAY-23",
      value: 150
    },
    {
      label: "DG",
      label1: "JUL-23",
      value: 105
    }
  ]
  constructor(private dashboardService:DashboardService) { }

  ngOnInit(): void {
  }
  ngOnChanges(changes: SimpleChange) {
    this.fetchData(this.id, this.fromDate, this.toDate);

  }

  fetchData(siteId:any,fromDate:any, toDate:any){
    this.dashboardService.fetchTopAssetConsumption(
      siteId?siteId:'',
      this.stations,
      this.equipmentTypes,
      this.materials,
      formatDate(fromDate, 'yyyy-MM-dd', 'en_US'),
      formatDate(toDate, 'yyyy-MM-dd', 'en_US'),
      1000
    )
    .pipe(take(1))
    .subscribe(res=>{
      this.data = res
      .filter(item=>{
        return parseInt(item.value2)<=5
      })
      .map(item=>{
        return {
          label: item.label2,
          value: parseFloat(item.value1).toFixed(0),
          label1: item.value2,
          label2: item.label,
        }
      });
    });
  }
  public color = (e: any): string => {
    return interpolateYlOrRd(e.value.value / e.max)
  };
  valueLabel(e:any){
    console.log(e);
    return e.dataItem.label2;
  }
}
