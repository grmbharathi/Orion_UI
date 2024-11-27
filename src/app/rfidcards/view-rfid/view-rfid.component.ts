import { Component, OnInit } from '@angular/core';
import { BreadCrumbItem } from '@progress/kendo-angular-navigation';
import { ActivatedRoute, Router } from '@angular/router';
import { RfidService } from '../rfid.service';
import { debounceTime, map, take } from 'rxjs/operators';
import { GridDataResult, PageChangeEvent } from '@progress/kendo-angular-grid';
import { filterToQueryParam, Sort } from 'src/app/core/api.types';
import { CompositeFilterDescriptor, SortDescriptor } from '@progress/kendo-data-query';

@Component({
  selector: 'app-view-rfid',
  templateUrl: './view-rfid.component.html',
  styleUrls: ['./view-rfid.component.scss']
})
export class ViewRfidComponent implements OnInit {

  public breadCrumItems: BreadCrumbItem[] = [
    {
      text: "RFID",
      title: "RFID",
    },
    {
      text: "View",
      title: "View",
    }
  ];

  rfid_id: any;
  rfidRequestDetails: any = [];
  status: any;
  public actionHistory: any[] = [];
  public gridView!: GridDataResult;
  public sort!: Sort;
  public page = 0;
  public skip = 0;
  public size = 10;
  public loading: boolean = false;
  
  today = new Date();
  format = "d/M/yyyy";
  newRequestForRFID: boolean = true;

  constructor(private route: ActivatedRoute,
    private rfidService: RfidService,
    private router: Router) {
      
     }

  ngOnInit(): void {
    this.rfid_id = this.route.snapshot.paramMap.get('rfid_id');
    this.status = this.route.snapshot.paramMap.get('status');
    this.getRFIDRequestDetailsById(this.rfid_id);
    this.loadRFIDRequestActionHistory(this.rfid_id,this.size, this.page, this.sort);
  }
  
  getRFIDRequestDetailsById(id : any){
    // call service 
    this.rfidService.getRFIDRequestDetailsById(id).pipe(take(1)).subscribe(res => {
      this.rfidRequestDetails = res;

      if(res.requestFor == 'REPLACEMENT'){
        this.newRequestForRFID = false
      }
      if(res.requestFor == 'NEW'){
        this.newRequestForRFID = true
      }
    }) 
  }

  public pageChange(event: PageChangeEvent): void {
    this.skip = event.skip;
    this.size = event.take;
    this.page = ((event.skip + event.take) / event.take) - 1;
    this.loadRFIDRequestActionHistory(this.rfid_id,this.size, this.page, this.sort);
  }

  public sortChange(sort: SortDescriptor[]): void {
    this.sort = {'field':sort[0].field, 'dir':sort[0].dir};
    this.loadRFIDRequestActionHistory(this.rfid_id,this.size, this.page, this.sort);
  }


  private loadRFIDRequestActionHistory(id : any,size: any, page: any, sort: any): void {
    this.loading = true;
    this.rfidService.getRFIDActionHistoryList(id,size, page, sort
        ).pipe(take(1)).subscribe(
        res => {
        this.actionHistory = res['content'];
        this.gridView = {
          data: this.actionHistory,
          total: res['page']['totalElements']
        };
        this.loading = false;
      }, err => {
        console.log(err);
      }
      )
  }
  onBreadCrumbItemClick(item:BreadCrumbItem){
    if(item.text === "RFID"){
      this.router.navigateByUrl("/cards");
    }
  }
}
