import {Component, OnInit, ViewChild, ViewContainerRef} from '@angular/core';
import {FormGroup, FormControl, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {ChipRemoveEvent} from '@progress/kendo-angular-buttons';
import {BreadCrumbItem} from '@progress/kendo-angular-navigation';
import {NotificationService} from '@progress/kendo-angular-notification';
import {CompositeFilterDescriptor} from '@progress/kendo-data-query';
import {take} from 'rxjs/operators';
import {Sort, filterToQueryParam} from 'src/app/core/api.types';
import {RfidService} from 'src/app/rfidcards/rfid.service';
import {AdminService} from '../admin.service';

@Component({
  selector: 'app-edit-bowser',
  templateUrl: './edit-bowser.component.html',
  styleUrls: ['./edit-bowser.component.scss']
})
export class EditBowserComponent implements OnInit {

  public breadCrumItems: BreadCrumbItem[] = [
    {
      text: "Bowser",
      title: "Bowser",
    },
    {
      text: "Edit",
      title: "Edit",
    }
  ];

  @ViewChild("appendTo", {read: ViewContainerRef})
  public appendTo: ViewContainerRef | undefined;
  public form: FormGroup = new FormGroup({
    bowserName: new FormControl('', [Validators.required]),
  })

  id: any;
  public loading: boolean = false;

  selectedBowser: any;
  selectedSite: any = [];
  selectedTerminal: any = [];

  siteDialogOpened: boolean = false;
  public sites: any[] = [];

  rfidDialogOpened: boolean = false;
  public rfids: any[] = [];

  terminalDialogueOpened: boolean = false;
  public terminals: any[] = [];

  selectedRFID: any = [];

  public filter!: CompositeFilterDescriptor;
  public page = 0;
  public skip = 0;
  public size = 10;
  public query: any = '';
  public sort!: Sort;
  bowserId: any;

  public prevSelectedSiteId: any;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private adminService: AdminService,
    private rfidService: RfidService,
    private notificationService: NotificationService,
  ) {
  }

  ngOnInit(): void {
    this.bowserId = this.route.snapshot.paramMap.get('id');
    this.getBowserDetailsById(this.bowserId);
  }

  getBowserDetailsById(bowserId: any) {
    this.adminService.getBowserDetailsById(bowserId).pipe(take(1)).subscribe(res => {
      this.selectedBowser = res;
      this.prevSelectedSiteId = this.selectedBowser?.site?.id;
      this.id = this.selectedBowser?.site?.id;
      this.selectedSite = this.selectedBowser.site;
      this.selectedRFID = this.selectedBowser.rfidRequest;
      this.selectedTerminal = this.selectedBowser.terminal;

      this.form.patchValue({
        bowserName: this.selectedBowser.name,
      })
    })
  }

  editBowser() {
    this.loading = true;
    if (!this.form.valid) {
      this.adminService.formErrorNotification(this.appendTo);
      this.loading = false;
      return;
    }
    let data = this.form.getRawValue();
    let bowserData = {
      id: this.bowserId,
      site: this.selectedSite,
      rfidRequest: this.selectedRFID,
      terminal: this.selectedTerminal,
      name: data.bowserName,
      cards: this.selectedBowser.cards
    }

    this.adminService.editBowser(bowserData, this.bowserId).pipe(take(1)).subscribe(res => {
      this.router.navigateByUrl('/admin/bowsers');
      this.showSuccess();
      this.loading = false;
    }, err => {
      this.showError(err);
      this.loading = false;
    })
  }

  onRemoveCard(evt: ChipRemoveEvent) {
    console.log("Remove event arguments: ", evt);
    const index = this.selectedBowser.cards
      .map((c: any) => c.tagNumber)
      .indexOf(evt.sender.label);
    this.selectedBowser.cards.splice(index, 1);
  }

  openSiteDialog() {
    this.siteDialogOpened = true;
    this.getSites(this.query, this.size, this.page, this.sort, this.filter);
  }

  getSites(query: any, size: any, page: any, sort: any, filter: any): void {
    this.rfidService.getSitesData(query, size, page, sort,
      filter ? filterToQueryParam(filter) : []
    ).pipe(take(1)).subscribe(res => {
      this.sites = res['content'];
    }, err => {
      console.log(err);
    })
  }

  public onSiteSelectionchange(e: any): void {
    this.selectedSite = e?.selectedRows[0]?.dataItem;
    this.id = this.selectedSite.id;
    this.siteDialogOpened = false;
    if (this.prevSelectedSiteId != this.id) {
      this.selectedRFID = '';
    } else if (this.prevSelectedSiteId == this.id) {
      this.selectedRFID = this.selectedBowser.rfidRequest;
    }
  }

  openRFIDDialog() {
    this.rfidDialogOpened = true;
    this.getRFIDs(this.query, this.size, this.page, this.sort, this.filter);
  }

  getRFIDs(query: any, size: any, page: any, sort: any, filter: any): void {
    this.rfidService.getRFIDData(this.id, query, size, page, sort,
      filter ? filterToQueryParam(filter) : []
    ).pipe(take(1)).subscribe(res => {
      this.rfids = res['content'];
    }, err => {
      console.log(err);
    })
  }

  openTerminalDialog() {
    this.terminalDialogueOpened = true;
    this.getTerminals(this.query, this.size, this.page, this.sort, this.filter);
  }

  getTerminals(query: any, size: any, page: any, sort: any, filter: any): void {
    this.rfidService.getTerminalsData(query, size, page, sort,
      filter ? filterToQueryParam(filter) : []
    ).pipe(take(1)).subscribe(res => {
      this.terminals = res['content'];
    }, err => {
      console.log(err);
    })
  }

  public onTerminalSelectionchange(e: any): void {
    this.selectedTerminal = e?.selectedRows[0]?.dataItem;
    this.id = this.selectedTerminal.id;
    this.terminalDialogueOpened = false;
  }


  public onRFIDSelectionchange(e: any): void {
    if (e.length != 0) {
      this.selectedRFID = e?.selectedRows[0]?.dataItem;
      this.selectedBowser.cards = [...this.selectedBowser.cards, ...e?.selectedRows.map((e: any) => e.dataItem)]
    }
    this.rfidDialogOpened = false;
  }

  onBreadCrumbItemClick(item: BreadCrumbItem) {
    if (item.text === "Bowser") {
      this.router.navigateByUrl("/admin/bowsers");
    }
  }

  public showSuccess(): void {
    this.notificationService.show({
      content: "Bowser created successfully",
      hideAfter: 4000,
      position: {horizontal: "center", vertical: "top"},
      animation: {type: "fade", duration: 400},
      type: {style: "success", icon: true},
    });
  }

  public showError(error: any): void {
    this.notificationService.show({
      content: error.error.message,
      hideAfter: 4000,
      position: {horizontal: "center", vertical: "top"},
      animation: {type: "fade", duration: 400},
      type: {style: "error", icon: true},
    });
  }

}
