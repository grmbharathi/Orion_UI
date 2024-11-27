import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { GridDataResult, PageChangeEvent, SelectableMode, SelectableSettings } from '@progress/kendo-angular-grid';
import { TextBoxComponent } from '@progress/kendo-angular-inputs';
import { SortDescriptor, CompositeFilterDescriptor } from '@progress/kendo-data-query';
import { debounceTime, take } from 'rxjs/operators';
import { filterToQueryParam, Sort } from 'src/app/core/api.types';
import { RfidService } from 'src/app/rfidcards/rfid.service';

@Component({
  selector: 'app-rfid-selection',
  templateUrl: './rfid-selection.component.html',
  styleUrls: ['./rfid-selection.component.scss']
})
export class RfidSelectionComponent implements OnInit {

  @Input()
  open: boolean = false;
  @Input()
  id!: string;
  @Output()
  rfidSelectionchange = new EventEmitter();
  @Output() 
  openChange:EventEmitter<any> = new EventEmitter;

  selectedRFID: any = [];
  public gridView!: GridDataResult;
  public sort!: Sort;
  public filter!: CompositeFilterDescriptor;
  public page = 0;
  public skip = 0;
  public size = 10;
  public loading: boolean = false;
  public query: any = '';
  public selectableSettings!: SelectableSettings;
  public rfids: any[] = [];

  @ViewChild('rfidSearchInput', { static: false })
  set rfidSearchInput(rfidSearchInput: TextBoxComponent) {
    if (rfidSearchInput) {
      rfidSearchInput.valueChange
        .pipe(
          debounceTime(1000)
        ).subscribe(
          (q: any) => {
            this.query = q;
            this.getRFIDs(this.query,this.size, this.page, this.sort, this.filter);
          });
    }
  }

  constructor(
    private rfidService: RfidService
  ) {
    this.setSelectableSettings("single");
  }

  ngOnInit(): void {}

  ngOnChanges(): void {
    this.getRFIDs(this.query, this.size, this.page, this.sort, this.filter);
  }
  getRFIDs(query:any,size: any, page: any, sort: any, filter: any): void {
    this.loading = true;
    
    this.rfidService.getRFIDData(this.id, query, size, page, sort,
      filter ? filterToQueryParam(filter) : []
    ).subscribe(res => {
      this.rfids = res['content'];
      this.gridView = {
        data: this.rfids,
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
    this.getRFIDs(this.query, this.size, this.page, this.sort, this.filter);
  }

  public sortChange(sort: SortDescriptor[]): void {
    this.sort = { 'field': sort[0].field, 'dir': sort[0].dir };
    this.getRFIDs(this.query, this.size, this.page, this.sort, this.filter);
  }

  public filterChange(filter: CompositeFilterDescriptor): void {
    this.filter = filter;
    this.getRFIDs(this.query, this.size, this.page, this.sort, this.filter);
  }

  public setSelectableSettings(mode: SelectableMode): void {
    this.selectableSettings = {
      mode: mode
    };
  }

  public selectionChangeForRFID(e : any): void {
    console.log(e);
    this.selectedRFID = e;
  }

  closeRFIDDialog() {
    console.log(this.selectedRFID);
    this.rfidSelectionchange.emit(this.selectedRFID);
  }
  onCancel(){
    this.open=false;
    this.openChange.emit(this.open);
  }

}
