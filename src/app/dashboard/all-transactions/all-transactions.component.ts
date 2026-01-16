import { formatDate } from '@angular/common';
import { Component, OnInit, ViewChild, ViewContainerRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { GridDataResult, PageChangeEvent } from '@progress/kendo-angular-grid';
import { TextBoxComponent } from '@progress/kendo-angular-inputs';
import { BreadCrumbItem } from '@progress/kendo-angular-navigation';
import { CompositeFilterDescriptor, SortDescriptor } from '@progress/kendo-data-query';
import { Observable } from 'rxjs';
import { debounceTime, finalize, map, take } from 'rxjs/operators';
import { filterToQueryParam, Sort } from 'src/app/core/api.types';
import { DashboardService } from '../dashboard.service';
import { sortBy } from 'lodash';
import * as moment from 'moment';
import { NotificationService } from '@progress/kendo-angular-notification';

@Component({
  selector: 'app-all-transactions',
  templateUrl: './all-transactions.component.html',
  styleUrls: ['./all-transactions.component.scss']
})
export class AllTransactionsComponent2 implements OnInit {

  selectedSite: any;
  selectedStation: any;
  selectedTerminal: any;
  public product: any[] = [];
  public gridView!: GridDataResult;
  public sort!: SortDescriptor[];
  public filter!: CompositeFilterDescriptor;
  public page = 0;
  public skip = 0;
  public size = 50;
  public loading: boolean = false;
  public query:any = '';
  public expandedState = false;
  public sitesData: any;
  public stationData: any;
  public terminalData:any;

  siteId: any;
  stationNumber:any;
  terminalNumber:any;

  date = new Date();
  public fromDateValue: Date = new Date(this.date.getFullYear(), this.date.getMonth(), 1);
  public toDateValue: Date = new Date();


  public disabledDates = (date: Date): boolean => {
  const today = new Date();
      return date > today;
    };

  format = "dd/MM/yyyy";

  selectedStationBasedOnTerminal:any;
  selectedTerminalDataBasedOnStation:any;
  public selectedTerminals = [];
  public cardTypes = [{id:'', name:'All'}, {id:'1', name:'RFID'}, {id:'2',name:'Proximity'}];
  public materials: Array<string> = [
    "All",
    "Coal",
    "OB",
    "Auxiliary"
  ];
  public equipmentTypes: Array<string> = sortBy([
    "All",
    "Tipper",
    "Excavator",
    "Loader",
    "Dozer",
    "Drill",
    "Grader",
    "Water Sprinkler",
    "Surface Miner",
    "Diesel Tanker",
    "DG",
    "Maintenance Van",
    "Light Tower",
    "Water Pump"
  ]);

  public form: FormGroup = new FormGroup({
    sites: new FormControl({ 'id': "", "name": "All"}, []),
    station: new FormControl({ 'id': "All", "name": "All" }, []),
    terminal: new FormControl({ 'id': "All", "description": "All" }, []),
    fromDate: new FormControl(this.fromDateValue, []),
    toDate: new FormControl(this.toDateValue, []),
    cardType: new FormControl({id:'', name:'All'}, []),
    materials: new FormControl('All', []),
    equipTypes: new FormControl('All', []),
  })
  fromDate: any;
  toDate: any;

  public breadCrumItems: BreadCrumbItem[] = [
    {
      text: "Home",
      title: "Home",
      icon: "home",
    },
    {
      text: "All Transaction",
      title: "All Transaction",
    }
  ]

  @ViewChild("appendTo", { read: ViewContainerRef })
  public appendTo: ViewContainerRef | undefined;

  @ViewChild('txtSearchStringInput', { static: false })
  set txtSearchStringInput(txtSearchStringInput: TextBoxComponent) {
    if (txtSearchStringInput) {
      txtSearchStringInput.valueChange
        .pipe(
          debounceTime(1000)
        ).subscribe(
          (q: any) => {
            this.query = q;
            //this.loadAllTransactions(this.query,this.size, this.page, this.sort, this.filter);
            this.filterTransaction();
          });
    }
  }

  constructor(private dashboardService: DashboardService,
    private notificationService:NotificationService,
    private route:ActivatedRoute,
    private router: Router) {
      this.fromDate = formatDate(this.fromDateValue, 'yyyy-MM-dd', 'en_US');
      this.toDate = formatDate(this.toDateValue, 'yyyy-MM-dd', 'en_US');
    }

  async ngOnInit() {
    this.dashboardService.getSitesData().pipe(take(1)).subscribe(res => {
      console.log("Sites:", res);
      if(res.length > 1) {
        this.sitesData = [{ id: '', name: 'All'}]
        this.selectedSite = { id: '', name: 'All' }
        this.sitesData.push(...res);
      } else {
        this.sitesData = res
        this.sitesData = { id: res[0]?.id, name: res[0]?.name}
        this.siteId = res[0]?.id;
      }
    });

    const res:any = await this.dashboardService.getStationsData().pipe(take(1)).toPromise();
    //.subscribe(res => {
      this.stationData = res["content"];
      this.stationData = [...[{ 'id': "All", "name": "All" }, ...this.stationData]];
    //}, err => { });

    this.fromDate = formatDate(this.fromDateValue, 'yyyy-MM-dd', 'en_US');
    this.toDate = formatDate(this.toDateValue, 'yyyy-MM-dd', 'en_US');

    this.subscribeToRouteParams();
    this.form.valueChanges
      .pipe(debounceTime(500))
      .subscribe(this.onFilterValuesChange.bind(this))

  }
  onFilterValuesChange(formData:any){
    const v = {
      cardType: formData['cardType']['id'],
      sites: formData['sites']['id'],
      station: formData['station']['number'],
      materials: formData['materials'],
      equipTypes: formData['equipTypes'],
      from: formatDate(formData['fromDate'], 'yyyy-MM-dd', 'en_US'),
      to: formatDate(formData['toDate'], 'yyyy-MM-dd', 'en_US')
    }
    this.router.navigate(['/dashboard/all-transactions'], { queryParams:
      { ...v},
    queryParamsHandling: 'merge' });

  }

  private subscribeToRouteParams(){
    this.route.queryParamMap
      .subscribe((params) => {
        console.log(moment(params.get('from')));
        let formData:any= {};
        if(params.has('from') && params.has('to')){
          formData['fromDate']  = new Date(params.get('from') as string)//moment(params.get('from')).toDate()
          formData['toDate'] = new Date(params.get('to') as string)
        }

        if(params.has('site')){
          const values = params.get('site') as string;
          if(values.trim().length===0){
            formData['sites'] = {id:'', name:"All"};
          } else {
            formData['sites'] = this.sitesData.find((item:any)=>{ return item.id === values.trim()});
          }
        }

        if(params.has('station')){
          const values = params.get('station') as string;
          if(values.trim().length===0){
            formData['station'] = {id:'', name:"All", number:''};
          } else {
            formData['station'] = this.stationData.find((item:any)=>{ return item.number === values.trim()});
          }
        }

        if(params.has('cardType')){
          const values = params.get('cardType') as string;
          if(values.trim().length===0){
            formData['cardType'] = {id:'', name:"All"};
          } else {
            formData['cardType'] = this.cardTypes.find((item)=>{ return item.id === values.trim()});
          }
        } else {
          formData['cardType'] = {id:'', name:"All"};
        }
        if(params.has('equipTypes')){
          const values = params.get('equipTypes') as string;
          if(values.trim().length>=0){
            formData['equipTypes'] = values.trim();
          }
        }
        if(params.has('materials')){
          const values = params.get('materials') as string;
          if(values.trim().length>=0){
            formData['materials'] = values.trim();
          }
        }
        this.form.patchValue(formData, {emitEvent:false});

      this.filterTransaction();
      });
  }

  public pageChange(event: PageChangeEvent): void {
    this.skip = event.skip;
    this.size = event.take;
    this.page = ((event.skip + event.take) / event.take) - 1;
    //this.loadAllTransactions(this.query,this.size, this.page, this.sort, this.filter);
    this.filterTransaction();
  }
  public sortChange(sort: SortDescriptor[]): void {
    this.sort = sort;//{ 'field': sort[0].field, 'dir': sort[0].dir };
    //this.loadAllTransactions(this.query,this.size, this.page, this.sort, this.filter);
    this.filterTransaction();
  }
  public filterChange(filter: CompositeFilterDescriptor): void {
    this.filter = filter;
    //this.loadAllTransactions(this.query,this.size, this.page, this.sort, this.filter);
    this.filterTransaction();
  }

  private loadAllTransactions(query:any,size: any, page: any, sort: any, filter: any): void {
    this.loading = true;
    this.dashboardService
      .getAllTransactions(this.siteId, this.stationNumber,
          this.terminalNumber,
          this.fromDate,
          this.toDate,
          query,size, page, sort,
      filter ? filterToQueryParam(filter) : []
    ).pipe(take(1)).subscribe(res => {
      this.product = res['content'];
      console.log(res);
      this.gridView = {
        data: this.product,
        total:  res['page']['totalElements']
      };
      this.loading = false;
    }, err => {
      this.dashboardService.apiErrorNotification(this.appendTo, err.error.message);
    })
  }

  public expandCollapseContent(): void {
    this.expandedState = !this.expandedState;
  }

  public durationSelectionChange(duration:any): void{

  }
  public exportAllData(): Observable<any> {
    this.loading = true;


    let data = this.form.getRawValue();
    this.fromDate = formatDate(data.fromDate, 'yyyy-MM-dd', 'en_US');
    // this.toDate = formatDate(data.toDate, 'yyyy-MM-dd', 'en_US');
      this.toDate = moment(data.toDate).endOf('day').format('YYYY-MM-DDTHH:mm:ss');
    this.siteId = data['sites']?.id;
    this.stationNumber = data['station']?.number;
    this.terminalNumber = '';
    const filter:CompositeFilterDescriptor = this.filter || { logic: "and", filters: [] };
    if(data['materials']){
      filter.filters.push({ logic: "and", filters:[{field:"material", operator:"eq", value: data['materials']}]});
    }
    if(data['equipTypes']){
      filter.filters.push({ logic: "and", filters:[{field:"equipType", operator:"eq", value: data['equipTypes']}]});
    }
    if(data['cardType']){
      filter.filters.push({ logic: "and", filters:[{field:"cardType", operator:"eq", value: data['cardType']['id']}]});
    }

    return  this.dashboardService.getAllTransactions(
        this.siteId,
      this.stationNumber,
      this.terminalNumber,
      this.fromDate,
      this.toDate,
      this.query,
      this.dashboardService.sizeForExcelExport, "0", this.sort,
      filter?filterToQueryParam(filter):[]
        ).pipe(
          take(1),
          map((res)=>{
              // add new key value pair with formatted data
              res["content"].map((item: any) => {
                item['startDateTimeDisplay'] = formatDate(item.startDateTime, 'dd/MM/YYYY h:mm:ss a', 'en_US');
                item['month'] = formatDate(item.startDateTime, 'MM', 'en_US');
                item['year'] = formatDate(item.startDateTime, 'yyyy', 'en_US');
                item['quantity'] = parseFloat(item.quantity);
                item['cardType'] = item.cardLayout;
                return item;
              });
              return <GridDataResult>{
              data: res["content"],
              total: parseInt(res['page']['totalElements']),
            }
          }),
          finalize(()=>{
            this.loading = false;
          })
        )
  }

  public resetFilter() {

    this.fromDate = new Date(this.date.getFullYear(), this.date.getMonth(), 1);
    this.toDate = new Date(this.date.getFullYear(), this.date.getMonth() + 1, 0);
    this.form.controls['fromDate'].setValue(this.fromDate);
    this.form.controls['toDate'].setValue(this.toDate);
    this.form.controls['sites'].setValue({ 'id': "", "name": "All" });
    this.form.controls['station'].setValue({ 'id': "All", "name": "All" });
    this.form.controls['terminal'].setValue({ 'id': "All", "description": "All" });
  }

  public stationSelectionChange(station: any): void {
    this.selectedStation = station;
    this.terminalData = this.selectedTerminals;

    if(this.selectedStation && this.selectedStation['id'] != 'All'){
      this.selectedTerminalDataBasedOnStation = this.terminalData.filter(
        (res : any) => {
          return res.stationId == this.selectedStation.stationId;
        }
      );
      this.terminalData = [...[{ 'id': "All", "description": "All" }, ...this.selectedTerminalDataBasedOnStation]];
    }
  }

  public terminalSelectionChange(terminal: any): void {
    this.selectedTerminal = terminal;
     this.selectedStationBasedOnTerminal = this.stationData.filter(
      (res : any) => {
        return res.stationId == this.selectedTerminal.stationId;
      }
    );
    if(this.selectedStationBasedOnTerminal && this.selectedStationBasedOnTerminal[0]['id'] != 'All'){
      this.form.patchValue({
        station: this.selectedStationBasedOnTerminal[0] ? this.selectedStationBasedOnTerminal[0] : '',
      });
      this.selectedStation = this.selectedStationBasedOnTerminal[0] ? this.selectedStationBasedOnTerminal[0] : '';
    }
  }

  public filterTransaction(){

    const data = this.form.getRawValue();
    const currentDate = new Date();
    const startDate= formatDate(data.fromDate, 'yyyy-MM-dd', 'en_US')
    const endDate=formatDate(data.toDate, 'yyyy-MM-dd', 'en_US');
    const futureDate = moment(currentDate).add(1, 'days').format('YYYY-MM-DD');

    if(startDate > endDate){
      this.notificationService.show({
        content: 'End date should not be less than start date',
        hideAfter:1500,
        position: { horizontal: 'center', vertical: 'top' },
        animation: { type: 'fade', duration: 800 },
        type: { style: 'error', icon: true }
      });
      return;
    } else if (futureDate <= endDate) {
      this.notificationService.show({
        content: 'Dates should not be in future',
        hideAfter: 1500,
        position: { horizontal: 'center', vertical: 'top' },
        animation: { type: 'fade', duration: 800 },
        type: { style: 'error', icon: true }
      });
      return
}


    this.fromDate = formatDate(data.fromDate, 'yyyy-MM-dd', 'en_US');
    // this.toDate = formatDate(data.toDate, 'yyyy-MM-dd', 'en_US');
      this.toDate = moment(data.toDate).endOf('day').format('YYYY-MM-DDTHH:mm:ss');
    this.siteId = data['sites']?.id;
    this.stationNumber = data['station']?.number;
    this.terminalNumber = '';
    const filter:CompositeFilterDescriptor = this.filter || { logic: "and", filters: [] };

    if(data['materials']){
      filter.filters.push({ logic: "and", filters:[{field:"material", operator:"eq", value: data['materials']}]});
    }
    if(data['equipTypes']){
      filter.filters.push({ logic: "and", filters:[{field:"equipType", operator:"eq", value: data['equipTypes']}]});
    }
    if(data['cardType']){
      filter.filters.push({ logic: "and", filters:[{field:"cardType", operator:"eq", value: data['cardType']['id']}]});
    }
    this.loadAllTransactions(this.query, this.size, this.page, this.sort, filter);
  }

}
