import { Component, OnInit, ViewChild } from '@angular/core';
import { RfidService } from '../rfid.service';
import { GridDataResult, PageChangeEvent } from '@progress/kendo-angular-grid';
import { orderBy, SortDescriptor, CompositeFilterDescriptor } from '@progress/kendo-data-query';
import { Router } from '@angular/router';
import { filterToQueryParam, Sort } from 'src/app/core/api.types';
import { debounceTime, map, take } from 'rxjs/operators';
import { TextBoxComponent } from '@progress/kendo-angular-inputs';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-approval-rfid-list',
  templateUrl: './approval-rfid-list.component.html',
  styleUrls: ['./approval-rfid-list.component.scss']
})
export class ApprovalRfidListComponent implements OnInit {

  public product: any[] = [];
  public gridView!: GridDataResult;
  public sort!: Sort;
  public filter!: CompositeFilterDescriptor;
  public page = 0;
  public skip = 0;
  public size = 10;
  public loading: boolean = false;
  public query:any = '';

  @ViewChild('txtSearchStringInput', { static: false })
  set txtSearchStringInput(txtSearchStringInput: TextBoxComponent) {
    if (txtSearchStringInput) {
      txtSearchStringInput.valueChange
        .pipe(
          debounceTime(1000)
        ).subscribe(
          (q: any) => {
            this.query = q;
            this.loadApprovalItems(this.query,this.size, this.page, this.sort, this.filter);
          });
    }
  }

  constructor(
    private rfidService: RfidService,
    private router: Router
  ) {
    this.loadApprovalItems(this.query,this.size, this.page, this.sort, this.filter);
  }

  ngOnInit(): void { }

  public pageChange(event: PageChangeEvent): void {
    this.skip = event.skip;
    this.size = event.take;
    this.page = ((event.skip + event.take) / event.take) - 1;
    this.loadApprovalItems(this.query,this.size, this.page, this.sort, this.filter);
  }
  
  public sortChange(sort: SortDescriptor[]): void {
    this.sort = {'field':sort[0].field, 'dir':sort[0].dir};
    this.loadApprovalItems(this.query,this.size, this.page, this.sort, this.filter);
  }

  public filterChange(filter: CompositeFilterDescriptor): void {
    this.filter = filter;
    this.loadApprovalItems(this.query,this.size, this.page, this.sort, this.filter);
  }

  private loadApprovalItems(query:any,size: any, page: any, sort: any, filter: any): void {
    this.loading = true;
    this.rfidService.getApprovalRFIDList(query,size, page, sort, 
        filter?filterToQueryParam(filter):[]
      ).pipe(take(1)).subscribe(res => {
      this.product = res['content'];
      this.gridView = {
        data: this.product,
        total: res['page']['totalElements']
      };
      this.loading = false;
    }, err => {
      console.log(err);
    })
  }
  public exportAllData(): Observable<any> {
    return  this.rfidService.getApprovalRFIDList(this.query,this.rfidService.sizeForExcelExport, "0", this.sort, 
              this.filter?filterToQueryParam(this.filter):[]
        ).pipe(
          take(1),
          map((res)=><GridDataResult>{
            data: res["content"],
            total: parseInt(res['page']['totalElements']),
          })
        )  
  }

  approveHandler(event: any) {
    if(event.dataItem.status == 'PENDING'){
      this.router.navigateByUrl(`/cards/review-rfid/${event.dataItem.id}/APPROVED`)  
    }  
  }

  rejectHandler(event:any){
    this.router.navigateByUrl(`/cards/review-rfid/${event.dataItem.id}/REJECTED`)
  }
  
  viewRFID(event:any){
    this.router.navigateByUrl(`/cards/view-rfid/${event.id}/approval`)
  }
}
