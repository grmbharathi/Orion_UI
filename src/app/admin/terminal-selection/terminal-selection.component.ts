import { Component, OnInit,Input, Output, ViewChild, EventEmitter } from '@angular/core';
import { GridDataResult, PageChangeEvent, SelectableMode, SelectableSettings } from '@progress/kendo-angular-grid';
import { TextBoxComponent } from '@progress/kendo-angular-inputs';
import { CompositeFilterDescriptor, SortDescriptor } from '@progress/kendo-data-query';
import { debounceTime, take } from 'rxjs/operators';
import { filterToQueryParam, Sort } from 'src/app/core/api.types';
import { RfidService } from 'src/app/rfidcards/rfid.service';

@Component({
  selector: 'app-terminal-selection',
  templateUrl: './terminal-selection.component.html',
  styleUrls: ['./terminal-selection.component.scss']
})
export class TerminalSelectionComponent implements OnInit {

  @Input()
  open:boolean = false;

  @Output() 
  terminalSelectionchange = new EventEmitter();
  
  @Output() 
  openChange:EventEmitter<any> = new EventEmitter


  terminalDialogueOpened: boolean = true;
  terminalData: any = [];
  selectedTerminal: any = [];

  public terminals: any[] = [];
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

  @ViewChild('terminalSearchInput', { static: false })
  set terminalSearchInput(terminalSearchInput: TextBoxComponent) {
    if (terminalSearchInput) {
      terminalSearchInput.valueChange
        .pipe(
          debounceTime(1000)
        ).subscribe(
          (q: any) => {
            this.query = q;
            this.getTerminals(this.query,this.size, this.page, this.sort, this.filter);
          });
    }
  }


  constructor(private rfidService: RfidService) { 
    this.setSelectableSettings();
  }

  ngOnInit(): void {
    this.getTerminals(this.query,this.size, this.page, this.sort, this.filter);
  }

  getTerminals(query:any,size: any, page: any, sort: any, filter: any): void {
    this.loading = true;
    this.rfidService.getTerminalsData(query,size, page, sort, 
        filter?filterToQueryParam(filter):[]
      ).pipe(take(1)).subscribe(res => {
      this.terminals = res['content'];
      this.gridView = {
        data: this.terminals,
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
    this.getTerminals(this.query,this.size, this.page, this.sort, this.filter);
  }
  
  public sortChange(sort: SortDescriptor[]): void {
    this.sort = {'field':sort[0].field, 'dir':sort[0].dir};
    this.getTerminals(this.query,this.size, this.page, this.sort, this.filter);
  }

  public filterChange(filter: CompositeFilterDescriptor): void {
    this.filter = filter;
    this.getTerminals(this.query,this.size, this.page, this.sort, this.filter);
  }
  
  public setSelectableSettings(): void {
     this.selectableSettings = {
      mode: "single"
    };
  }

  public selectionChangeForTerminal(e : any): void {
    this.selectedTerminal = e;
  }

  closeTerminalDialog() {
    this.terminalSelectionchange.emit(this.selectedTerminal);
  }

  onCancel(){
    this.open=false;
    this.openChange.emit(this.open);
  }

}
