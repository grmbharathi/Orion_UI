import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NavigatorFilterEvent } from '@progress/kendo-angular-charts';
import { MultiSelectComponent } from '@progress/kendo-angular-dropdowns';
import { NotificationService } from '@progress/kendo-angular-notification';
import * as moment from 'moment';
import { debounce, debounceTime, distinctUntilChanged, take } from 'rxjs/operators';
import { DashboardService } from 'src/app/dashboard/dashboard.service';

@Component({
  selector: 'app-dashboard2',
  templateUrl: './dashboard2.component.html',
  styleUrls: ['./dashboard2.component.scss']
})
export class Dashboard2Component implements OnInit {

  public sites: Array<{ id: string, name: string }> = [];
  public id!: string;
  public selectedSites: { id: string, name: string } = { id: '', name: '' }
  public contractors: Array<{id:string, name:string}> = [
    {id: "1", name: "NMC"}
  ];

  public selectedContractors: any = [{id: "1", name: "NMC"}];
  public materialTypes: Array<string> = [
    "All",
    "Coal", 
    "OB",
    "Auxiliary"
  ];

  // @ViewChild('equipTypes')
  // equipTypes!: MultiSelectComponent;

  @ViewChild('materials')
  materials!: MultiSelectComponent;

  @ViewChild('stationsSelectField')
  stationsSelectField!: MultiSelectComponent;


  public stations: Array<{id:string, name:string, number:string}> = [
    {id: "", name: "All", number:''}
  ];
  public selectedStations:any = [{ 'id': "All", "name": "All", "number":'' }];
  public selectedEquipmentTypes: Array<string> = []; 

  public selectedMaterials: Array<string> = ['All']
  
  public maxDate!: Date;

  public range = { 
    start:new Date(new Date().getFullYear(), new Date().getMonth(), 1)
    , end: new Date() 
  };

  public fromDate: any = this.range.start;
  public toDate: any = this.range.end;

  constructor( 
    private dashboardService: DashboardService,private notificationService:NotificationService,
    private route: ActivatedRoute, private router: Router) { }

  async ngOnInit() {

    this.maxDate = moment().toDate();

    this.dashboardService.getSitesData().pipe(take(1)).subscribe(res => {
      if(res.length > 1) {
        this.sites = [{ id: '', name: 'All'}]
        this.selectedSites = { id: '', name: 'All' }
        this.sites.push(...res);
      } else {
        this.sites = res
        this.selectedSites = { id: res[0]?.id, name: res[0]?.name }
        this.id = res[0]?.id;
      }
    });

    const res:any = await this.dashboardService.getStationsData().pipe(take(1)).toPromise();
    //.subscribe(res => {
      const stations = res["content"];
      this.stations = [...[{ 'id': "All", "name": "All", "number":'' }, ...stations]];

    this.route.queryParamMap
      .subscribe((params) => {
        console.log(moment(params.get('from')));
        if(params.has('from') && params.has('to')){
          this.range = { 
            start: new Date(params.get('from') as string)//moment(params.get('from')).toDate()
            , end: new Date(params.get('to') as string) 
          }
          this.fromDate = this.range.start;
          this.toDate = this.range.end;
        }

        if(params.has('materials')){
          const values = params.get('materials') as string;
          if(values.trim().length===0){
            this.selectedMaterials = ['All'] ;
          } else {
            this.selectedMaterials = values.split(',');
          }
        } else {
          this.selectedMaterials = ['All'] ;
        }
        if(params.has('stations')){
          const values = params.get('stations') as string;
          if(values.trim().length===0){
            this.selectedStations = [{ 'id': "All", "name": "All", "number":'' }];
          } else {
            const selected = values.split(',');
            this.selectedStations = this.stations.filter(ele=>{
              return selected.includes(ele.number);
            });
          }
        } else {
          this.selectedStations = [{ 'id': "All", "name": "All", "number":'' }];
        }
      }
    );
  }

  public onSitesSelectionChange(site: any): void {
    this.selectedSites = site;
    this.id = site?.id;
    this.router.navigate(['/dashboard'], { queryParams: {siteId: site.id },
      queryParamsHandling: 'merge'
    });
  }

  ngAfterViewInit() {

    if(this.materials){
      this.materials.valueChange.asObservable().pipe(
        debounceTime(500), distinctUntilChanged()
      ).subscribe((e)=>{
        const selected = e.includes('All')? 'All' : e.join(",");
          this.router.navigate(['/dashboard'], { queryParams: 
            { materials: selected},  
          queryParamsHandling: 'merge' });

      })
    }
    if(this.stationsSelectField){
      this.stationsSelectField.valueChange.asObservable().pipe(
        debounceTime(500), distinctUntilChanged()
      ).subscribe((e)=>{
        console.log("????", e);
        const selectedNumbers = e.map(itm=>itm.number);
        const selected = selectedNumbers.includes('')? '' : selectedNumbers.join(",");
          this.router.navigate(['/dashboard'], { queryParams: 
            { stations: selected},  
          queryParamsHandling: 'merge' });

      })
    }
  }
  dateChanged(e:{from:Date, to:Date}){
    console.log("dateChanged >>>>>>",e);
    console.log("dateChanged >>>>>>",moment(e.from).format('yyyy-MM-DD'));
    this.router.navigate(['/dashboard'], { queryParams: 
      { from: moment(e.from).format('yyyy-MM-DD'), 
        to: moment(e.to).format('yyyy-MM-DD') },  
    queryParamsHandling: 'merge' });
  }
  onSelectEquipmentType(e:string){
    this.router.navigate(['/dashboard'], { queryParams: 
      { equipmentTypes:e},  
    queryParamsHandling: 'merge' });

  }
  onCardSelect(layoutId:any){
    this.router.navigate(['/dashboard/all-transactions'], { queryParams: 
      { cardType:layoutId, 
        from: moment(this.range.start).format('yyyy-MM-DD'), 
        to:  moment(this.range.end).format('yyyy-MM-DD')
      },  
    queryParamsHandling: 'merge' });
  }

  onMaterialSelect(material:any){
    this.router.navigate(['/dashboard'], { queryParams: 
      { materials:material, 
        from: moment(this.range.start).format('yyyy-MM-DD'), 
        to:  moment(this.range.end).format('yyyy-MM-DD')
      },  
    queryParamsHandling: 'merge' });
  }
  onSelectBowser(stationNumber:string){
    this.router.navigate(['/dashboard'], { queryParams: 
      { stations:stationNumber, 
        from: moment(this.range.start).format('yyyy-MM-DD'), 
        to:  moment(this.range.end).format('yyyy-MM-DD')
      },  
    queryParamsHandling: 'merge' });

  }
  onApply() {
    const currentDate = new Date();
    const startDate=moment(this.range.start).format('yyyy-MM-DD')
    const endDate=moment(this.range.end).format('yyyy-MM-DD')
    const futureDate = moment(currentDate).add(1, 'days').format('YYYY-MM-DD');
  
    if(startDate > endDate){
      this.notificationService.show({
        content: 'End date should not be less than start date ',
        hideAfter: 1500,
        position: { horizontal: 'center', vertical: 'top' },
        animation: { type: 'fade', duration: 800 },
        type: { style: 'error', icon: true }
      });      
    }else if (futureDate <= endDate) {
          this.notificationService.show({
            content: 'Dates should not be in future',
            hideAfter: 1500,
            position: { horizontal: 'center', vertical: 'top' },
            animation: { type: 'fade', duration: 800 },
            type: { style: 'error', icon: true }
          });  
    }    
    else {
      this.router.navigate(['/dashboard'], {
          queryParams: {
              from: startDate,
              to: endDate
          },
          queryParamsHandling: 'merge'
      });
   }
  }
}
