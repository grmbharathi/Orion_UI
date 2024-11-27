import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { GridDataResult, PageChangeEvent } from '@progress/kendo-angular-grid';
import { TextBoxComponent } from '@progress/kendo-angular-inputs';
import { CompositeFilterDescriptor, SortDescriptor } from '@progress/kendo-data-query';
import { Observable } from 'rxjs';
import { debounceTime, map, take } from 'rxjs/operators';
import { filterToQueryParam, Sort } from 'src/app/core/api.types';
import { RfidService } from '../rfid.service';

@Component({
  selector: 'app-authorisation-rfid',
  templateUrl: './authorisation-rfid.component.html',
  styleUrls: ['./authorisation-rfid.component.scss']
})

export class AuthorisationRfidComponent implements OnInit {
  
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
            this.loadAuthorisationItems(this.query,this.size, this.page, this.sort, this.filter);
          });
    }
  }

  constructor(
    private rfidService: RfidService,
    private router: Router
  ) {
    this.loadAuthorisationItems(this.query,this.size, this.page, this.sort, this.filter);
  }

  ngOnInit(): void { }

  public pageChange(event: PageChangeEvent): void {
    this.skip = event.skip;
    this.size = event.take;
    this.page = ((event.skip + event.take) / event.take) - 1;
    this.loadAuthorisationItems(this.query,this.size, this.page, this.sort, this.filter);
  }
  
  public sortChange(sort: SortDescriptor[]): void {
    this.sort = {'field':sort[0].field, 'dir':sort[0].dir};
    this.loadAuthorisationItems(this.query,this.size, this.page, this.sort, this.filter);
  }

  public filterChange(filter: CompositeFilterDescriptor): void {
    this.filter = filter;
    this.loadAuthorisationItems(this.query,this.size, this.page, this.sort, this.filter);
  }

  private loadAuthorisationItems(query:any,size: any, page: any, sort: any, filter: any): void {
    this.loading = true;
    this.rfidService.getAuthorisationRFIDList(query,size, page, sort, 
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
    return  this.rfidService.getAuthorisationRFIDList(this.query,this.rfidService.sizeForExcelExport, "0", this.sort, 
              this.filter?filterToQueryParam(this.filter):[]
        ).pipe(
          take(1),
          map((res)=><GridDataResult>{
            data: res["content"],
            total: parseInt(res['page']['totalElements']),
          })
        )  
  }

  authorizedHandler(event: any) {
    if(event.dataItem.status == 'APPROVED'){
      this.router.navigateByUrl(`/cards/review-rfid/${event.dataItem.id}/AUTHORISED`)
    }     
  }

  rejectHandler(event:any){
    this.router.navigateByUrl(`/cards/review-rfid/${event.dataItem.id}/REJECTED`)
  }

  viewRFID(event:any){
    this.router.navigateByUrl(`/cards/view-rfid/${event.id}/authorisation`)
  }
}
