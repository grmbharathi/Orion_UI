import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { GridDataResult, SelectableMode, PageChangeEvent } from '@progress/kendo-angular-grid';
import { TextBoxComponent } from '@progress/kendo-angular-inputs';
import { SelectableSettings } from '@progress/kendo-angular-treeview';
import { CompositeFilterDescriptor, SortDescriptor } from '@progress/kendo-data-query';
import { debounceTime, take } from 'rxjs/operators';
import { Sort, filterToQueryParam } from 'src/app/core/api.types';
import { RfidService } from '../rfid.service';

@Component({
  selector: 'app-asset-selection',
  templateUrl: './asset-selection.component.html',
  styleUrls: ['./asset-selection.component.scss']
})
export class AssetSelectionComponent implements OnInit {

  @Input()
  open:boolean = false;

  @Input()
  id!: string;

  @Output() assetSelectionchange = new EventEmitter();

  @Output() 
  openChange:EventEmitter<any> = new EventEmitter;
  
  assetDialogOpened: boolean = true;
  assetData: any = [];
  selectedAsset: any | undefined;

  public assets: any[] = [];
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

  @ViewChild('assetSearchInput', { static: false })
  set assetSearchInput(assetSearchInput: TextBoxComponent) {
    if (assetSearchInput) {
      assetSearchInput.valueChange
        .pipe(
          debounceTime(1000)
        ).subscribe(
          (q: any) => {
            this.query = q;
            this.getAssets(this.query,this.size, this.page, this.sort, this.filter);
          });
    }
  }

  constructor(private rfidService: RfidService) { 
    this.setSelectableSettings();
  }

  ngOnInit(): void {}
  
  ngOnChanges(): void {
    this.getAssets(this.query,this.size, this.page, this.sort, this.filter);
  }

  getAssets(query:any,size: any, page: any, sort: any, filter: any) : void {
    this.loading = true;
    this.rfidService.getAssetData(this.id, query, size, page, sort, 
        filter?filterToQueryParam(filter):[]
      ).pipe(take(1)).subscribe(res => {
      this.assets = res['content'];
      this.gridView = {
        data: this.assets,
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
    this.getAssets(this.query,this.size, this.page, this.sort, this.filter);
  }
  
  public sortChange(sort: SortDescriptor[]): void {
    this.sort = {'field':sort[0].field, 'dir':sort[0].dir};
    this.getAssets(this.query,this.size, this.page, this.sort, this.filter);
  }

  public filterChange(filter: CompositeFilterDescriptor): void {
    this.filter = filter;
    this.getAssets(this.query,this.size, this.page, this.sort, this.filter);
  }
  
  public setSelectableSettings(): void {
     this.selectableSettings = {
      mode: "single"
    };
  }

  public selectionChangeForAsset(e : any): void {
     this.selectedAsset = e;
  }
  
  closeAssetDialog() {
    this.assetSelectionchange.emit(this.selectedAsset);
  }

  onCancel(){
    this.open=false;
    this.openChange.emit(this.open);
  }
}
