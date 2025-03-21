import { formatDate } from '@angular/common';
import { Component, Input, OnInit, SimpleChange } from '@angular/core';
import { random } from 'lodash';
import { take } from 'rxjs/operators';
import { DashboardService } from 'src/app/dashboard/dashboard.service';
import { interpolateYlOrRd } from "d3-scale-chromatic";

@Component({
  selector: 'app-equipment-type-monthly-widget',
  templateUrl: './equipment-type-monthly-widget.component.html',
  styleUrls: ['./equipment-type-monthly-widget.component.scss']
})
export class EquipmentTypeMonthlyWidgetComponent implements OnInit {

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
  public data:any[] = []
  constructor(private dashboardService:DashboardService) { }

  ngOnInit(): void {
    //this.data = this.randomData();

  }
  ngOnChanges(changes: SimpleChange) {
    //this.data = this.randomData();    
    this.fetchData(this.id, this.fromDate, this.toDate);

   }

   fetchData(siteId:any,fromDate:any, toDate:any){
    this.dashboardService.fetchMonthlyTopAssetConsumption(
      siteId ? siteId:'',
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
      .map(item=>{
        return {
          label: item.label,
          value1: (parseFloat(item.value1)/1000).toFixed(0),
          value: (parseFloat(item.value1)/1000).toFixed(0),
          label2: item.label2,
        }
      });
    });
  }

   onSeriesClick(e:any){
    console.log(e);
   } 

  randomData() {
    const equipmentTypesData = [
      
      {
        "label": "DG",
        "value2": "26",
        "value1": "6461.80",
        "label2": null
      },
      {
        "label": "Dozer",
        "value2": "88",
        "value1": "13162.80",
        "label2": null
      },
      {
        "label": "Drill",
        "value2": "54",
        "value1": "12093.50",
        "label2": null
      },
      {
        "label": "Excavator",
        "value2": "157",
        "value1": "44632.50",
        "label2": null
      },
      {
        "label": "Grader",
        "value2": "44",
        "value1": "5907.30",
        "label2": null
      },
      {
        "label": "Light Tower",
        "value2": "6",
        "value1": "342.00",
        "label2": null
      },
      {
        "label": "Loader",
        "value2": "48",
        "value1": "8071.85",
        "label2": null
      },
      {
        "label": "Maintenance Van",
        "value2": "11",
        "value1": "888.70",
        "label2": null
      },
      {
        "label": "Surface Miner",
        "value2": "1",
        "value1": "779.40",
        "label2": null
      },
      {
        "label": "Tipper",
        "value2": "222",
        "value1": "21401.55",
        "label2": null
      },
      {
        "label": "Water Pump",
        "value2": "23",
        "value1": "3096.30",
        "label2": null
      },
      {
        "label": "Water Sprinkler",
        "value2": "3",
        "value1": "88.50",
        "label2": null
      }
    ];

    let result: Array<any>=[];
    const months = ["APR-23", "MAY-23", "JUN-23", "JUL-23"];
    months.forEach(m=>{
      equipmentTypesData.forEach(d=>{
        const v1 = parseFloat(d['value1'])
        const value = random(v1-v1*20/100, v1+v1*20/100);
        result.push({
          label1: m,
          label: d['label'],
          value: value.toFixed(0)
        })
      })
    });

    return result;
  }

  public color = (e: any): string => {
    return interpolateYlOrRd(e.value.value / e.max)
  };
  public color1 = (e: any): string => {
    let c = interpolateYlOrRd(e.value.value1 / e.max)
    console.log(">>>>>>>>", e);
    return c;
  };
  valueLabel(e:any){
    console.log(e);
    return e.dataItem.value1;
  }

}
