import { Component, Input, OnInit, SimpleChange } from '@angular/core';
import { DashboardService } from '../../dashboard.service';
import { GridDataResult } from '@progress/kendo-angular-grid';
import { map, take } from 'rxjs/operators';

@Component({
  selector: 'app-vehicle-month-aggregate',
  templateUrl: './vehicle-month-aggregate.component.html',
  styleUrls: ['./vehicle-month-aggregate.component.scss']
})
export class VehicleMonthAggregateComponent1 implements OnInit {
  @Input()
  public id!: any;
  @Input()
  public fromDate!: any;
  @Input()
  public toDate!: any;

  public loading:boolean=false;
  public gridView!: GridDataResult;

  public months:string[] = [];

  constructor(
    private dashboardService: DashboardService
  ) { }

  ngOnInit(): void {
  }
  ngOnChanges(changes: SimpleChange) {
    this.loadData();
  }

  loadData(){
    this.loading = true;

    this.dashboardService.getVehicleMonthAggregate(this.id, this.fromDate, this.toDate,'')
    .pipe(take(1)).subscribe(res => {
      let gridData = res;
      this.months = this.getMonthsBetweenDates(this.fromDate, this.toDate);
      this.gridView = {
        data: gridData,
        total: gridData.length
      };
      this.loading = false;
    }, err => {
      console.log(err);
    })
  }
  getMonthsBetweenDates(sStartDate:string, sEndDate:string) {
    var months:string[] = [];

    // Set the start date to the first day of the month
    let startDate = new Date(sStartDate);
    startDate.setDate(1);
    let endDate = new Date(sEndDate);
    // Loop through each month and add it to the array
    while (startDate <= endDate) {
      var year = startDate.getFullYear();
      var month = startDate.getMonth() + 1; // Add 1 because getMonth() is zero-based
      var monthString = '' + year + '_'+ (month < 10 ? '0' : '') + month; // Pad month with leading zero if needed
      months.push(monthString);

      // Move to the next month
      startDate.setMonth(startDate.getMonth() + 1);
    }

    return months;
  }

  exportAllData(){
    return this.dashboardService.getVehicleMonthAggregate(this.id, this.fromDate, this.toDate,'')
    .pipe(
      take(1),
      map((res)=>{
        let gridData = res.map( (ele:any)=>{
            return {...ele, ...ele.data}
          }
        )
        return <GridDataResult>{
            data: gridData
          }
      })
    )
  }


}
