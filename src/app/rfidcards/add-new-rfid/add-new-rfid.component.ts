import { Component, Input, OnInit, ViewChild, ViewContainerRef } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { PageChangeEvent } from '@progress/kendo-angular-dropdowns/common/models/page-change-event';
// import { PageChangeEvent } from '@progress/kendo-angular-dropdowns/dist/es2015/common/models/page-change-event';
import { GridDataResult, SelectableMode } from '@progress/kendo-angular-grid';
import { TextBoxComponent } from '@progress/kendo-angular-inputs';
import { IntlService } from '@progress/kendo-angular-intl';
import { BreadCrumbItem } from '@progress/kendo-angular-navigation';
import { NotificationService } from '@progress/kendo-angular-notification';
import { SelectableSettings } from '@progress/kendo-angular-treeview';
import { CompositeFilterDescriptor, SortDescriptor } from '@progress/kendo-data-query';
import { debounceTime, take } from 'rxjs/operators';
import { filterToQueryParam, Sort } from 'src/app/core/api.types';
import { RfidService } from '../rfid.service';
import { SiteSelectionComponent } from '../site-selection/site-selection.component';

@Component({
  selector: 'app-add-new-rfid',
  templateUrl: './add-new-rfid.component.html',
  styleUrls: ['./add-new-rfid.component.scss']
})
export class AddNewRfidComponent implements OnInit {

  public breadCrumItems: BreadCrumbItem[] = [
    {
      text: "RFID",
      title: "RFID",
    },
    {
      text: "New",
      title: "New",
    }
  ];
  public form: FormGroup = new FormGroup({
    expiryDate: new FormControl('', [Validators.required]),
    releaseDate: new FormControl('', [Validators.required]),
    tankCapacity: new FormControl('', [Validators.required]),
    rfidTagNo: new FormControl('', [Validators.minLength(19), Validators.maxLength(19)]),
    oldRfidTagNo: new FormControl('', [Validators.minLength(19), Validators.maxLength(19)]),
    blockDate: new FormControl('')
  })
  siteDialogOpened: boolean = false;
  siteData: any = [];
  selectedSite: any = [];

  loggedInUserSitesId:any = [];
  loggedInuserSiteIdStrig:any;

  assetDialogOpened: boolean = false;
  assetData: any = [];
  selectedAsset: any | undefined;

  cardLayoutDialogOpened: boolean = false;

  requestFor: any;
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

  selectedCardSystem: any;
  public cardSystemData: Array<{ id: string; name: string }> = [];
  public cardSystemD: any;

  selectedCardLayout: any | undefined;
  public cardLayoutData: Array<{ id: string; description: string }> = [];
  public cardLayoutD: any;

  public releaseDateValue: Date = new Date();
  public expiryDateValue: Date = new Date();
  format = "d/M/yyyy";

  public sites: any[] = [];
  public gridView!: GridDataResult;
  public sort!: Sort;
  public filter!: CompositeFilterDescriptor;
  public page = 0;
  public skip = 0;
  public size = 10;
  public loading: boolean = false;
  public query: any = '';

  public checkboxOnly = true;
  public mode: SelectableMode = 'single';
  public drag = false;
  public selectableSettings!: SelectableSettings;

  @ViewChild("appendTo", { read: ViewContainerRef })
  public appendTo: ViewContainerRef | undefined;
  id: any;

  constructor(
    private rfidService: RfidService,
    private router: Router,
    private intl: IntlService,
    private notificationService: NotificationService
  ) {
    this.setSelectableSettings();
  }

  ngOnInit(): void {
    this.getCardLayouts();
    this.getCardSystems();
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

  selectionChange(cardSystem: any) {
    this.selectedCardSystem = cardSystem;
  }

  selectionRequestForRFID(requestForRFID: any) {
    this.requestFor = requestForRFID;

    if (requestForRFID.id == 'REPLACEMENT') {
      this.newRequestForRFID = false
    }
    if (requestForRFID.id == 'NEW') {
      this.newRequestForRFID = true;
    }
  }

  cardLayoutselectionChange(cardLayout: any) {
    this.selectedCardLayout = cardLayout;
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

  saveRFID() {
    this.loading = true;
    if (!this.form.valid) {
      this.rfidService.formErrorNotification(this.appendTo);
      this.loading = false;
      return;
    }
    let data = this.form.getRawValue();
    let rfidData = {
      "site": this.selectedSite,
      "vehicle": this.selectedAsset,
      "cardLayout": this.selectedCardLayout,
      "cardSystem": this.selectedCardSystem,
      "fleetName": this.selectedAsset['fleetName'],
      "tagNumber": data.rfidTagNo.trim(),
      "oldTagNumber": data.oldRfidTagNo.trim(),
      "status": "DRAFT",
      "tankCapacity": data.tankCapacity,
      "releaseDate": data.releaseDate,
      "blockDate": data.blockDate,
      "expiryDate": data.expiryDate,
      "requestFor": this.requestFor.id
    }
    this.rfidService.addRFID(rfidData).pipe(take(1)).subscribe(res => {
      this.router.navigateByUrl('cards');
      this.showSuccess();
      this.loading = false;
    }, err => {
      this.showError(err);
      this.loading = false;
    })

  }

  openSiteDialog() {
    this.siteDialogOpened = true;
  }

  closeSiteDialog() {
    this.siteDialogOpened = false;
  }

  openAssetDialog() {
    this.assetDialogOpened = true;
  }

  closeAssetDialog() {
    this.assetDialogOpened = false;
  }

  onBreadCrumbItemClick(item: BreadCrumbItem) {
    if (item.text === "RFID") {
      this.router.navigateByUrl("/cards");
    }
  }

  public setSelectableSettings(): void {
    this.selectableSettings = {
      mode: "single"
    };
  }

  public onSiteSelectionchange(e: any): void {
    this.selectedSite = e?.selectedRows[0]?.dataItem;
    this.id = this.selectedSite.id;
    this.siteDialogOpened = false;
  }

  public onAssetSelectionchange(e: any): void {
    this.selectedAsset = e?.selectedRows[0]?.dataItem;
    this.assetDialogOpened = false;
    this.form.patchValue({
      'tankCapacity' : this.selectedAsset.tankCapacity
    });
  }

  public showSuccess(): void {
    this.notificationService.show({
      content: "RFID Request created successfully",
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
