import { Component, OnInit, ViewChild, ViewContainerRef } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { BreadCrumbItem } from '@progress/kendo-angular-navigation';
import { NotificationService } from '@progress/kendo-angular-notification';
import { take } from 'rxjs/operators';
import { RfidService } from '../rfid.service';

@Component({
  selector: 'app-edit-rfid',
  templateUrl: './edit-rfid.component.html',
  styleUrls: ['./edit-rfid.component.scss']
})
export class EditRfidComponent implements OnInit {

  public loading: boolean = false;
  rfid_id: any;
  selectedRFID: any;
  expiryDate: any;
  releaseDate: any;
  format = "d/M/yyyy";

  public form: FormGroup = new FormGroup({
    expiryDate: new FormControl('', [Validators.required]),
    releaseDate: new FormControl('', [Validators.required]),
    tankCapacity: new FormControl('', [Validators.required]),
    rfidTagNo: new FormControl('', [Validators.minLength(19), Validators.maxLength(19)]),
    oldRfidTagNo: new FormControl('', [Validators.minLength(19), Validators.maxLength(19)]),
    requestFor: new FormControl('',[Validators.required]),
    blockDate: new FormControl(''),
  })

  selectedCardSystem: any;
  public cardSystemData: Array<{ id: string; name: string }> = [];
  public cardSystemD: any;

  selectedCardLayout: any | undefined;
  public cardLayoutData: Array<{ id: string; description: string }> = [];
  public cardLayoutD: any;

  newRequestForRFID: boolean = true;
  public requestForRFID: Array<{ id: string; name: string }> = [
    {
      id: "NEW",
      name: "New",
    },
    {
      id: "REPLACEMENT",
      name: "Replacement",
    }
  ];

  public breadCrumItems: BreadCrumbItem[] = [
    {
      text: "RFID",
      title: "RFID",
    },
    {
      text: "Edit",
      title: "Edit",
    }
  ];


  @ViewChild("appendTo", { read: ViewContainerRef })
  public appendTo: ViewContainerRef | undefined;

  constructor(
    private route: ActivatedRoute,
    private rfidService: RfidService,
    private router: Router,
    private notificationService: NotificationService
  ) { }


  ngOnInit(): void {
    this.getCardLayouts();
    this.getCardSystems();

    this.rfid_id = this.route.snapshot.paramMap.get('rfid_id');
    this.rfidService.fetchRFID(this.rfid_id).subscribe(res => {
      this.selectedRFID = res;
      if(this.selectedRFID.requestFor == 'REPLACEMENT'){
        this.newRequestForRFID = false;
        this.form.patchValue({
          oldRfidTagNo: this.selectedRFID.oldTagNumber,
          rfidTagNo: this.selectedRFID.tagNumber,
        })  
      }
      else{
        this.newRequestForRFID = true;
        this.form.patchValue({
          rfidTagNo: this.selectedRFID.tagNumber,
        })  
      }
      let expiryDate = new Date(+this.selectedRFID.expiryDate);
      let releaseDate = new Date(+this.selectedRFID.releaseDate);
      let blockDate;
      if(this.selectedRFID.blockDate) {
        blockDate = new Date(+this.selectedRFID.blockDate);
      }

      this.selectedCardSystem  = this.selectedRFID.cardSystem;
      this.selectedCardLayout  = this.selectedRFID.cardLayout;

      this.form.patchValue({
        tankCapacity: this.selectedRFID.tankCapacity,
        cardSystem: this.selectedRFID.cardSystem,
        cardLayout: this.selectedRFID.cardLayout,
        cardCustomer: this.selectedRFID.cardLayout.customer,
        cardNumber: this.selectedRFID.cardLayout.number,
        expiryDate: expiryDate,
        releaseDate: releaseDate,
        requestFor: this.selectedRFID.requestFor,
        blockDate: blockDate,
        rfidTagNo: this.selectedRFID.tagNumber.trim(),
        oldRfidTagNo: this.selectedRFID.oldTagNumber.trim()
      });
    });
    
  }

  getCardSystems() {
    this.rfidService.getCardSystems().pipe(take(1)).subscribe(res => {
      this.cardSystemData = res['content'];
      this.cardSystemD = this.cardSystemData.slice();
    })
  }

  getCardLayouts() {
    this.rfidService.getCardLayoutData().pipe(take(1)).subscribe(res => {
      this.cardLayoutData = res['content'];
      this.cardLayoutD = this.cardLayoutData.slice();
    })
  }

  handleFilterForCardLayout(value: string){
    this.cardLayoutD = this.cardLayoutData.filter(
      (s) => s.description.toLowerCase().indexOf(value.toLowerCase()) !== -1
    );
  }

  handleFilterForCardSystem(value: string){
    this.cardSystemD = this.cardSystemData.filter(
      (s) => s.name.toLowerCase().indexOf(value.toLowerCase()) !== -1
    );
  }


  selectionChange(cardSystem: any) {
    this.selectedCardSystem = cardSystem;
  }

  cardLayoutselectionChange(cardLayout: any) {
    this.selectedCardLayout = cardLayout;
  }

  selectionRequestForRFID(requestForRFID: any) {
    if (requestForRFID.id == 'REPLACEMENT') {
      this.newRequestForRFID = false
    }
    if (requestForRFID.id == 'NEW') {
      this.newRequestForRFID = true;
    }
  }

  editRFID() {
    this.loading = true;
    let data = this.form.getRawValue();
    if (!this.form.valid) {
      this.rfidService.formErrorNotification(this.appendTo);
      this.loading = false;
      return;
    }
    let rfidData = {
      "id": this.selectedRFID.id,
      "site": this.selectedRFID.site,
      "vehicle": this.selectedRFID.vehicle,
      "cardLayout": this.selectedCardLayout,
      "cardSystem": this.selectedCardSystem,
      "fleetName": this.selectedRFID.fleetName,
      "tagNumber": data.rfidTagNo.trim(),
      "oldTagNumber": data.oldRfidTagNo.trim(),
      "tankCapacity": data.tankCapacity,
      "status": this.selectedRFID.status,
      "authorisedBy": this.selectedRFID.authorisedBy,
      "approvedBy": this.selectedRFID.approvedBy,
      "releaseDate": data.releaseDate,
      "expiryDate": data.expiryDate,
      "requestFor": data.requestFor,
      "blockDate": data.blockDate
    }
    this.rfidService.editRFID(rfidData, this.rfid_id).subscribe(res => {
      this.router.navigateByUrl('cards');
      this.showSuccess();
      this.loading = false;
    }, err => {
      this.showError(err);
      this.loading = false;
    })
  }

  onBreadCrumbItemClick(item: BreadCrumbItem) {
    if (item.text === "RFID") {
      this.router.navigateByUrl("/cards");
    }
  }

  public showSuccess(): void {
    this.notificationService.show({
      content: "RFID Request Updated successfully",
      hideAfter: 4000,
      position: { horizontal: "center", vertical: "top" },
      animation: { type: "fade", duration: 400 },
      type: { style: "success", icon: true },
    });
  }

  public showError(error: any): void {
    this.notificationService.show({
      content: error.error.message,
      hideAfter: 4000,
      position: { horizontal: "center", vertical: "top" },
      animation: { type: "fade", duration: 400 },
      type: { style: "error", icon: true },
    });
  }
}
