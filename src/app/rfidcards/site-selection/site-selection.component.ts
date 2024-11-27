import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { GridDataResult, PageChangeEvent, SelectableMode, SelectableSettings } from '@progress/kendo-angular-grid';
import { TextBoxComponent } from '@progress/kendo-angular-inputs';
import { CompositeFilterDescriptor, SortDescriptor } from '@progress/kendo-data-query';
import { debounceTime, take } from 'rxjs/operators';
import { filterToQueryParam, Sort } from 'src/app/core/api.types';

import { AddNewRfidComponent } from '../add-new-rfid/add-new-rfid.component';
import { RfidService } from '../rfid.service';

@Component({
  selector: 'app-site-selection',
  templateUrl: './site-selection.component.html',
  styleUrls: ['./site-selection.component.scss']
})
export class SiteSelectionComponent implements OnInit {
 

  @Input()
  open:boolean = false;

  @Output() 
  siteSelectionchange = new EventEmitter();
  
  @Output() 
  openChange:EventEmitter<any> = new EventEmitter;

  siteDialogOpened: boolean = true;
  siteData: any = [];
  selectedSite: any = [];

  public sites: any[] = [];
  public gridView!: GridDataResult;
  public sort!: Sort;
  public filter!: CompositeFilterDescriptor;
  public page = 0;
  public skip = 0;
  public size = 10;
  public loading: boolean = false;
  public query:any = '';

  public checkboxOnly = true;
  public mode: SelectableMode = 'single';
  public drag = false;
  public selectableSettings!: SelectableSettings;

  loggedInUserSitesId:any = [];

  loggedInuserSiteIdStrig:any;

  @ViewChild('siteSearchInput', { static: false })
  set siteSearchInput(siteSearchInput: TextBoxComponent) {
    if (siteSearchInput) {
      siteSearchInput.valueChange
        .pipe(
          debounceTime(1000)
        ).subscribe(
          (q: any) => {
            this.query = q;
            this.getSiteDropdownData(this.query, this.size, this.page, this.sort, this.filter);
          });
    }
  }

  constructor(private rfidService: RfidService) { 
    this.setSelectableSettings();
  }

  ngOnInit(): void {
    this.getSiteDropdownData(this.query, this.size, this.page, this.sort, this.filter);
  }

   getSiteDropdownData(query: any, size: any, page: any, sort: any, filter: any){
    this.fetchLoggedInUserSitesData();
    setTimeout(() => {
      this.getSites(this.query, this.size, this.page, this.sort, this.filter);
    }, 500);
    
  }

 fetchLoggedInUserSitesData(){
    this.rfidService.getLoggedInUserSitesData().pipe(take(1)).subscribe(res => {
      this.siteData = res;

      this.siteData.forEach((element: any) => {
          this.loggedInUserSitesId.push(element.id);
      });
      this.loggedInuserSiteIdStrig = this.loggedInUserSitesId.toString()
    }, err => {
      console.log(err);
    })
    
  }

  getSites(query:any,size: any, page: any, sort: any, filter: any): void {
    this.loading = true;
    this.rfidService.getLoggedInUserSitesDataForSiteSelection(query,size, page, sort, 
        this.loggedInuserSiteIdStrig,
        filter?filterToQueryParam(filter):[]
      ).pipe(take(1)).subscribe(res => {
      this.sites = res['content'];
      this.gridView = {
        data: this.sites,
        total: res['page']['totalElements']
      };
      this.loading = false;
    }, err => {
      console.log(err);
    })
  }
  
  public pageChange(event: PageChangeEvent): void {
    this.skip = event.skip;
    this.size = event.take;
    this.page = ((event.skip + event.take) / event.take) - 1;
    this.getSiteDropdownData(this.query, this.size, this.page, this.sort, this.filter);
  }
  
  public sortChange(sort: SortDescriptor[]): void {
    this.sort = {'field':sort[0].field, 'dir':sort[0].dir};
    this.getSiteDropdownData(this.query, this.size, this.page, this.sort, this.filter);
  }

  public filterChange(filter: CompositeFilterDescriptor): void {
    this.filter = filter;
    this.getSiteDropdownData(this.query, this.size, this.page, this.sort, this.filter);
  }
  
  public setSelectableSettings(): void {
     this.selectableSettings = {
      mode: "single"
    };
  }

  public selectionChangeForSite(e : any): void {
    this.selectedSite = e;
  }

  closeSiteDialog() {
    this.siteSelectionchange.emit(this.selectedSite);
  }

  onCancel(){
    this.open=false;
    this.openChange.emit(this.open);
  }
  
}
