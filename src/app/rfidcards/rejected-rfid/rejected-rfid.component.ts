import { Component, OnInit, ViewChild } from '@angular/core';
import { RfidService } from '../rfid.service';
import { GridDataResult, PageChangeEvent } from '@progress/kendo-angular-grid';
import { orderBy, SortDescriptor, CompositeFilterDescriptor } from '@progress/kendo-data-query';
import { ActivatedRoute, Router } from '@angular/router';
import { filterToQueryParam, Sort } from 'src/app/core/api.types';
import { debounceTime, map, take } from 'rxjs/operators';
import { TextBoxComponent } from '@progress/kendo-angular-inputs';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-rejected-rfid',
  templateUrl: './rejected-rfid.component.html',
  styleUrls: ['./rejected-rfid.component.scss']
})
export class RejectedRfidComponent implements OnInit {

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
            this.loadRFIDRejectedItems(this.query,this.size, this.page, this.sort, this.filter);
          });
    }
  }

  constructor(private rfidService: RfidService,private router: Router,private route: ActivatedRoute) { 
    this.loadRFIDRejectedItems(this.query,this.size, this.page, this.sort, this.filter);
  }

  ngOnInit(): void {  }

  public pageChange(event: PageChangeEvent): void {
    this.skip = event.skip;
    this.size = event.take;
    this.page = ((event.skip + event.take) / event.take) - 1;
    this.loadRFIDRejectedItems(this.query,this.size, this.page, this.sort, this.filter);
  }

  public sortChange(sort: SortDescriptor[]): void {
    this.sort = {'field':sort[0].field, 'dir':sort[0].dir};
    this.loadRFIDRejectedItems(this.query,this.size, this.page, this.sort, this.filter);
  }

  public filterChange(filter: CompositeFilterDescriptor): void {
    this.filter = filter;
    this.loadRFIDRejectedItems(this.query,this.size, this.page, this.sort, this.filter);
  }

  private loadRFIDRejectedItems(query:any,size: any, page: any, sort: any, filter: any): void {
    this.loading = true;
    this.rfidService.getRejectedRFIDList(query,size, page, sort, 
      filter?filterToQueryParam(filter):[]
        ).pipe(take(1)).subscribe(res => {
        this.product = res['content'];
        this.gridView = {
          data: this.product,
          total: res['page']['totalElements']
        };
        this.loading = false;
      })
  }
  public exportAllData(): Observable<any> {
    return  this.rfidService.getRejectedRFIDList(this.query,this.rfidService.sizeForExcelExport, "0", this.sort, 
              this.filter?filterToQueryParam(this.filter):[]
        ).pipe(
          take(1),
          map((res)=><GridDataResult>{
            data: res["content"],
            total: parseInt(res['page']['totalElements']),
          })
        )  
  }

  viewHandler(event: any){
    this.router.navigateByUrl(`/cards/view-rfid/${event.dataItem.id}/rejected`)
  }

  cancelHandler(event:any){
    this.router.navigateByUrl(`/cards/review-rfid/${event.dataItem.id}/CANCELLED`)
  }
}
