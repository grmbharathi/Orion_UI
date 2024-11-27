import {Component, OnInit, ViewChild, ViewContainerRef} from '@angular/core';
import {FormGroup, FormControl, Validators} from '@angular/forms';
import {Router} from '@angular/router';
import {ChipRemoveEvent} from '@progress/kendo-angular-buttons';
import {BreadCrumbItem} from '@progress/kendo-angular-navigation';
import {NotificationService} from '@progress/kendo-angular-notification';
import {CompositeFilterDescriptor} from '@progress/kendo-data-query';
import {take} from 'rxjs/operators';
import {filterToQueryParam, Sort} from 'src/app/core/api.types';
import {RfidService} from 'src/app/rfidcards/rfid.service';
import {AdminService} from '../admin.service';

@Component({
  selector: 'app-add-bowser',
  templateUrl: './add-bowser.component.html',
  styleUrls: ['./add-bowser.component.scss']
})
export class AddBowserComponent implements OnInit {

  public breadCrumItems: BreadCrumbItem[] = [
    {
      text: "BOWSER",
      title: "BOWSER",
    },
    {
      text: "New",
      title: "New",
    }
  ];

  @ViewChild("appendTo", {read: ViewContainerRef})
  public appendTo: ViewContainerRef | undefined;
  siteDialogOpened: boolean = false;

  public loading: boolean = false;

  public sites: any[] = [];
  selectedSite: any = [];
  rfidDialogOpened: boolean = false;

  public rfids: any[] = [];
  selectedRFID: any = [];
  selectedCards: any[] = [];
  id: any;

  public terminals: any[] = [];
  selectedTerminal: any = [];
  terminalDialogueOpened: boolean = false;

  public filter!: CompositeFilterDescriptor;
  public page = 0;
  public skip = 0;
  public size = 10;
  public query: any = '';
  public sort!: Sort;

  public form: FormGroup = new FormGroup({
    bowserName: new FormControl('', [Validators.required]),
  })

  constructor(
    private router: Router,
    private rfidService: RfidService,
    private adminService: AdminService,
    private notificationService: NotificationService
  ) {
  }

  ngOnInit(): void {
  }

  onBreadCrumbItemClick(item: BreadCrumbItem) {
    if (item.text === "BOWSER") {
      this.router.navigateByUrl("/admin/bowsers");
    }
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

  openTerminalDialog() {
    this.terminalDialogueOpened = true;
    this.getSites(this.query, this.size, this.page, this.sort, this.filter);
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
    this.terminalDialogueOpened = false;
  }

  public onSiteSelectionchange(e: any): void {
    this.selectedSite = e?.selectedRows[0]?.dataItem;
    this.siteDialogOpened = false;
  }

  openRFIDDialog() {
    this.rfidDialogOpened = true;
    //this.getRFIDs(this.query, this.size, this.page, this.sort, this.filter);
  }

  /*
    getRFIDs(query: any, size: any, page: any, sort: any, filter: any): void {
      this.rfidService.getRFIDData(this.selectedSite.id, query, size, page, sort,
        filter ? filterToQueryParam(filter) : []
      ).pipe(take(1)).subscribe(res => {
        this.rfids = res['content'];
      }, err => {
        console.log(err);
      })
    }
    */

  public onRFIDSelectionchange(e: any): void {
    if (e.length != 0) {
      this.selectedRFID = e?.selectedRows[0]?.dataItem;
      this.selectedCards = [...this.selectedCards, ...e?.selectedRows.map((e: any) => e.dataItem)]

    }

    this.rfidDialogOpened = false;
  }

  onRemoveCard(evt: ChipRemoveEvent) {
    const index = this.selectedCards
      .map((c: any) => c.tagNumber)
      .indexOf(evt.sender.label);
    this.selectedCards.splice(index, 1);
  }

  saveBowser() {
    this.loading = true;
    if (!this.form.valid) {
      this.adminService.formErrorNotification(this.appendTo);
      this.loading = false;
      return;
    }
    let data = this.form.getRawValue();

    let bowserData = {
      site: {
        id: this.selectedSite.id,
        name: this.selectedSite.name
      },
      terminal: {
        id: this.selectedTerminal.id,
        description: this.selectedTerminal.description
      },
      rfidRequest: {
        id: this.selectedRFID.id,
        tagNumber: this.selectedRFID.tagNumber
      },
      cards: this.selectedCards,
      name: data.bowserName
    }
    this.adminService.createBowser(bowserData).pipe(take(1)).subscribe(res => {
      this.router.navigateByUrl('/admin/bowsers');
      this.showSuccess();
      this.loading = false;
    }, err => {
      this.showError(err);
      this.loading = false;
    })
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
