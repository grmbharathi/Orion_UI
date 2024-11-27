import { Component, OnInit, ViewChild, ViewContainerRef } from '@angular/core';
import { RfidService } from './rfid.service';
import { GridDataResult, PageChangeEvent } from '@progress/kendo-angular-grid';
import { SortDescriptor, orderBy, CompositeFilterDescriptor } from '@progress/kendo-data-query';
import { filterToQueryParam, Sort } from '../core/api.types';
import { debounceTime, map, take } from 'rxjs/operators';
import { Router } from '@angular/router';
import { TextBoxComponent } from '@progress/kendo-angular-inputs';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-rfidcards',
  templateUrl: './rfidcards.component.html',
  styleUrls: ['./rfidcards.component.scss']
})
export class RFIDCardsComponent implements OnInit {

  public product: any[] = [];
  public gridView!: GridDataResult;
  public sort!: Sort;
  public filter!: CompositeFilterDescriptor;
  public page = 0;
  public skip = 0;
  public size = 10;
  public loading: boolean = false;
  public query:any = '';

  @ViewChild("appendTo", { read: ViewContainerRef })
  public appendTo: ViewContainerRef | undefined;

 @ViewChild('txtSearchStringInput', { static: false })
  set txtSearchStringInput(txtSearchStringInput: TextBoxComponent) {
    if (txtSearchStringInput) {
      txtSearchStringInput.valueChange
        .pipe(
          debounceTime(1000)
        ).subscribe(
          (q: any) => {
            this.query = q;
            this.loadItems(this.query,this.size, this.page, this.sort, this.filter);
          });
    }
  }

  constructor(
    private rfidService: RfidService,
    private router: Router
  ) {
    this.loadItems(this.query,this.size, this.page, this.sort, this.filter);
  }

  ngOnInit(): void { }

  public pageChange(event: PageChangeEvent): void {
    this.skip = event.skip;
    this.size = event.take;
    this.page = ((event.skip + event.take) / event.take) - 1;
    this.loadItems(this.query,this.size, this.page, this.sort, this.filter);
  }
  public sortChange(sort: SortDescriptor[]): void {
    this.sort = { 'field': sort[0].field, 'dir': sort[0].dir };
    this.loadItems(this.query,this.size, this.page, this.sort, this.filter);
  }
  public filterChange(filter: CompositeFilterDescriptor): void {
    this.filter = filter;
    this.loadItems(this.query,this.size, this.page, this.sort, this.filter);
  }

  private loadItems(query:any,size: any, page: any, sort: any, filter: any): void {
    this.loading = true;
    this.rfidService.getRFID(query,size, page, sort,
      filter ? filterToQueryParam(filter) : []
    ).pipe(take(1)).subscribe(res => {
      this.product = res['content'];
      this.gridView = {
        data: this.product,
        total: res['page']['totalElements']
      };
      this.loading = false;
    }, err => {
      this.rfidService.apiErrorNotification(this.appendTo, err.error.message);
    })
  }
  public exportAllData(): Observable<any> {
    return  this.rfidService.getRFID(this.query,this.rfidService.sizeForExcelExport, "0", this.sort, 
              this.filter?filterToQueryParam(this.filter):[]
        ).pipe(
          take(1),
          map((res)=><GridDataResult>{
            data: res["content"],
            total: parseInt(res['page']['totalElements']),
          })
        )  
  }

  editHandler(event: any) {
    this.router.navigateByUrl(`/cards/edit-rfid/${event.dataItem.id}`)
  }
  cancelHandler(event:any){
    this.router.navigateByUrl(`/cards/review-rfid/${event.dataItem.id}/CANCELLED`)
  }

  sentForApprovalHandler(event:any) {
    this.router.navigateByUrl(`/cards/review-rfid/${event.id}/DRAFT`)
  }
  
  viewRFID(event:any){
    this.router.navigateByUrl(`/cards/view-rfid/${event.id}/MYREQUEST`)
  }
}
