import { Component, Input, OnInit,SimpleChange } from '@angular/core';
import { GridDataResult, PageChangeEvent } from '@progress/kendo-angular-grid';
import { CompositeFilterDescriptor, SortDescriptor } from '@progress/kendo-data-query';
import { debounceTime, map,take } from 'rxjs/operators';
import { filterToQueryParam, Sort } from 'src/app/core/api.types';
import { DashboardService } from '../../dashboard.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-average-consumption-exception-widget',
  templateUrl: './average-consumption-exception-widget.component.html',
  styleUrls: ['./average-consumption-exception-widget.component.scss']
})
export class AverageConsumptionExceptionWidgetComponent implements OnInit {

  @Input()
  public id!: any;
  @Input()
  public fromDate!: any;
  @Input()
  public toDate!: any;

  public gridView!: GridDataResult;
  public sort!: Sort;
  public filter!: CompositeFilterDescriptor;
  public page = 0;
  public skip = 0;
  public size = 10;
  public loading: boolean = false;
  public query: any = '';
  public gridData: any[] = [];
  siteId: any = "null";
  date = new Date();
  public transactionDateVal: Date = new Date(this.date.getFullYear(), this.date.getMonth(), 1);

  constructor(
    private dashboardService: DashboardService
  ) { }
  
  ngOnInit(): void {    
  }

  ngOnChanges(changes: SimpleChange) {
    if(this.id == "All" || this.id == undefined) {
      this.siteId = null;
      this.loadAverageConsumptionExceptionData(this.siteId, this.query, this.size, this.page, this.sort, this.filter);
    }
    else {
      this.siteId = this.id;
      this.loadAverageConsumptionExceptionData(this.siteId, this.query, this.size, this.page, this.sort, this.filter);
    }
  }

  public pageChange(event: PageChangeEvent): void {
    this.skip = event.skip;
    this.size = event.take;
    this.page = ((event.skip + event.take) / event.take) - 1;
    this.loadAverageConsumptionExceptionData(this.siteId, this.query, this.size, this.page, this.sort, this.filter);
  }

  public sortChange(sort: SortDescriptor[]): void {
    this.sort = { 'field': sort[0].field, 'dir': sort[0].dir };
    this.loadAverageConsumptionExceptionData(this.siteId, this.query, this.size, this.page, this.sort, this.filter);
  }

  public filterChange(filter: CompositeFilterDescriptor): void {
    this.filter = filter;
    this.loadAverageConsumptionExceptionData(this.siteId, this.query, this.size, this.page, this.sort, this.filter);
  }

  loadAverageConsumptionExceptionData(id: any, query: any, size: any, page: any, sort: any, filter: any): void {
    this.loading = true;

    this.dashboardService.getAverageConsumptionExceptionDetails(id, this.fromDate, this.toDate, query, size, page, sort,
      filter ? filterToQueryParam(filter) : []
    ).pipe(take(1)).subscribe(res => {
      this.gridData = res;

      this.gridView = {
        data: this.gridData,
        total: this.gridData.length
      };
      this.loading = false;
    }, err => {
      console.log(err);
    })
  }

  public exportAllData(): Observable<any> {
    return  this.dashboardService.getAverageConsumptionExceptionDetails(this.siteId,this.fromDate, this.toDate, this.query, 
      this.dashboardService.sizeForExcelExport, this.page, this.sort,
      this.filter ? filterToQueryParam(this.filter) : []
    ).pipe(
          take(1),
          map((res)=>{
              // add new key value pair with formatted data 
              res.map((item: any) => {
                item['quantity'] = parseFloat(item.quantity);
                item['tank_capacity'] = parseFloat(item.tank_capacity);
                return item;
              });
              return <GridDataResult>{
              data: res
            }
          })
        )  
  }

}
