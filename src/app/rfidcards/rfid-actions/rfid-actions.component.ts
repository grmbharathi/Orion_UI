import { Component, OnInit, ViewChild, ViewContainerRef } from '@angular/core';
import { BreadCrumbItem } from '@progress/kendo-angular-navigation';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { RfidService } from '../rfid.service';
import { take } from 'rxjs/operators';
import {Location} from '@angular/common';
import { GridDataResult, PageChangeEvent } from '@progress/kendo-angular-grid';
import { Sort } from 'src/app/core/api.types';
import { SortDescriptor } from '@progress/kendo-data-query';
import { NotificationService } from '@progress/kendo-angular-notification';

@Component({
  selector: 'app-rfid-actions',
  templateUrl: './rfid-actions.component.html',
  styleUrls: ['./rfid-actions.component.scss']
})
export class RfidActionsComponent implements OnInit {

  public breadCrumItems: BreadCrumbItem[] = [
    {
      text: "RFID",
      title: "RFID",
    },
    {
      text: "Actions",
      title: "Actions",
    }
  ];

  public form: FormGroup = new FormGroup({
    note : new FormControl('',[Validators.required])
  })

  rfid_id: any;
  status: any;
  rfidRequestDetails: any = [];

  public actionHistory: any[] = [];
  public gridView!: GridDataResult;
  public sort!: Sort;
  public page = 0;
  public skip = 0;
  public size = 10;
  public loading: boolean = false;

  @ViewChild("appendTo", { read: ViewContainerRef })
  public appendTo: ViewContainerRef | undefined;

  constructor(
    private route: ActivatedRoute,
    private rfidService: RfidService,
    private router: Router,
    private _location: Location,
    private notificationService: NotificationService
  ) { }

  ngOnInit(): void {
    this.rfid_id = this.route.snapshot.paramMap.get('rfid_id');
    this.status = this.route.snapshot.paramMap.get('status');
    this.getRFIDRequestDetailsById(this.rfid_id);
    this.loadRFIDRequestActionHistory(this.rfid_id,this.size, this.page, this.sort);
  }

  getRFIDRequestDetailsById(id : any) {
    this.rfidService.getRFIDRequestDetailsById(id).pipe(take(1)).subscribe(res => {
      this.rfidRequestDetails = res;
    })
  }

  rfidActionSubmit(params : any): void {
    this.loading = true;
    if (!this.form.valid) {
      this.rfidService.formErrorNotification(this.appendTo);
      this.loading = false;
      return;
    }
    let data = this.form.getRawValue();
    let rfidData = {
      "action": params,
      "note": data.note
    }
    if(params != null || params != undefined){
      if(params == 'PENDING'){
        this.rfidService.rfidActionsForApproval(rfidData,this.rfid_id).pipe(take(1)).subscribe(res => {
          this._location.back();
          this.showSuccess();
          this.loading = false;
        }, err => {
          this.showError(err);
          this.loading = false;
        });      
      } else if(params == 'APPROVED'){
        this.rfidService.rfidActionsApproved(rfidData,this.rfid_id).pipe(take(1)).subscribe(res => {
          this.router.navigateByUrl('cards/approved');
          this.showSuccess();
          this.loading = false;
        }, err => {
          this.showError(err);
          this.loading = false;
        });       
      } else if(params == 'AUTHORISED'){
        this.rfidService.rfidActionsAuthorised(rfidData,this.rfid_id).pipe(take(1)).subscribe(res => {
          this._location.back();
          this.showSuccess();
          this.loading = false;
        }, err => {
          this.showError(err);
          this.loading = false;
        }); 
      } else if(params == 'REJECTED'){
        this.rfidService.rfidActionsRejected(rfidData,this.rfid_id).pipe(take(1)).subscribe(res => {
          this.router.navigateByUrl('cards/rejected');
          this.showSuccess();
          this.loading = false;
        }, err => {
          this.showError(err);
          this.loading = false;
        });       
      }
    }    
  }

  backClicked(){
    this._location.back();
  }
  onBreadCrumbItemClick(item:BreadCrumbItem){
    if(item.text === "RFID"){
      this.router.navigateByUrl("/cards");
    }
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
    this.rfidService.getRFIDActionHistoryList(id,size, page, sort
        ).pipe(take(1)).subscribe(
        res => {
        this.actionHistory = res['content'];
        this.gridView = {
          data: this.actionHistory,
          total: res['page']['totalElements']
        };
      }, err => {
        console.log(err);
      }
      )
  }

  public showSuccess(): void {
    this.notificationService.show({
      content: "RFID Request action performed successfully",
      hideAfter: 4000,
      position: { horizontal: "center", vertical: "top" },
      animation: { type: "fade", duration: 400 },
      type: { style: "success", icon: true },
    });
  }

  public showError(error:any): void {
    this.notificationService.show({
      content: error.error.message,
      hideAfter: 4000,
      position: { horizontal: "center", vertical: "top" },
      animation: { type: "fade", duration: 400 },
      type: { style: "error", icon: true },
    });
  }
}
