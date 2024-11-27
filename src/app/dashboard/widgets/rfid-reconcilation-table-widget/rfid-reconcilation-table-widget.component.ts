import { Component, Input, OnInit,SimpleChange } from '@angular/core';
import { GridDataResult, PageChangeEvent } from '@progress/kendo-angular-grid';
import { CompositeFilterDescriptor, SortDescriptor } from '@progress/kendo-data-query';
import { debounceTime, map,take } from 'rxjs/operators';
import { filterToQueryParam, Sort } from 'src/app/core/api.types';
import { DashboardService } from '../../dashboard.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-rfid-reconcilation-table-widget',
  templateUrl: './rfid-reconcilation-table-widget.component.html',
  styleUrls: ['./rfid-reconcilation-table-widget.component.scss']
})
export class RfidReconcilationTableWidgetComponent1 implements OnInit {

  @Input()
  public id!: any;

  @Input()
  public fromDate!: any;

  @Input()
  public toDate!: any;

  @Input()
  loggedInuserSiteIdStrig:any;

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

  constructor(
    private dashboardService: DashboardService
  ) { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChange) {
      if(this.id == "All") {
        this.siteId = "All";
        this.loadRFIDReconciliationData(this.siteId, this.query, this.size, this.page, this.sort, this.filter);
      }
      else {
        this.siteId = this.id;
        this.loadRFIDReconciliationData(this.siteId, this.query, this.size, this.page, this.sort, this.filter);
      }
  }

  public pageChange(event: PageChangeEvent): void {
    this.skip = event.skip;
    this.size = event.take;
    this.page = ((event.skip + event.take) / event.take) - 1;
    this.loadRFIDReconciliationData(this.siteId, this.query, this.size, this.page, this.sort, this.filter);
  }

  public sortChange(sort: SortDescriptor[]): void {
    this.sort = { 'field': sort[0].field, 'dir': sort[0].dir };
    this.loadRFIDReconciliationData(this.siteId, this.query, this.size, this.page, this.sort, this.filter);
  }

  public filterChange(filter: CompositeFilterDescriptor): void {
    this.filter = filter;
    this.loadRFIDReconciliationData(this.siteId, this.query, this.size, this.page, this.sort, this.filter);
  }

  loadRFIDReconciliationData(id: any, query: any, size: any, page: any, sort: any, filter: any): void {
    this.loading = true;
    if(this.loggedInuserSiteIdStrig !== undefined){
      this.dashboardService.getRFIDReconcilation(id, this.fromDate, this.toDate, query, size, page, sort,
        this.loggedInuserSiteIdStrig,
        filter ? filterToQueryParam(filter) : []
      ).pipe(take(1)).subscribe(res => {
        this.gridData = res['content'];

        this.gridView = {
          data: this.gridData,
          total: res['page']['totalElements']
        };
        this.loading = false;
      }, err => {
        console.log(err);
      })
    }

  }

  public exportAllData(): Observable<any> {
    return  this.dashboardService.getRFIDReconcilation(this.id, this.fromDate, this.toDate, this.query, this.size, this.page, this.sort,
      this.loggedInuserSiteIdStrig,
        this.filter ? filterToQueryParam(this.filter) : []
      ).pipe(
          take(1),
          map((res)=><GridDataResult>{
            data: res["content"],
            total: parseInt(res['page']['totalElements']),
          })
        )
  }
}
