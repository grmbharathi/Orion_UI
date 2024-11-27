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

  public sites: Array<{id:string, name:string}> = [
    {id: "", name: "All"},
    {id: "1", name: "Suliyari"}
  ];
  public contractors: Array<{id:string, name:string}> = [
    {id: "1", name: "NMC"}
  ];
  public selectedSites: any = [{id: "1", name: "Suliyari"}];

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

  // public equipmentTypes: Array<string> = _.sortBy([
  //   "All",
  //   "Tipper", 
  //   "Excavator",
  //   "Loader",
  //   "Dozer",
  //   "Drill",
  //   "Grader",
  //   "Water Sprinkler",
  //   "Surface Miner",
  //   "Diesel Tanker",
  //   "DG",
  //   "Maintenance Van",
  //   "Light Tower",
  //   "Water Pump"
  // ]);

  public stations: Array<{id:string, name:string, number:string}> = [
    {id: "", name: "All", number:''}
  ];
  public selectedStations:any = [{ 'id': "All", "name": "All", "number":'' }];
  public selectedEquipmentTypes: Array<string> = []; 

  public selectedMaterials: Array<string> = ["Coal", "OB", 
  "Auxiliary"] 
  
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
        // if(params.has('equipmentTypes')){
        //   const values = params.get('equipmentTypes') as string;
        //   if(values.trim().length===0){
        //     this.selectedEquipmentTypes = ["All"];
        //   } else {
        //     this.selectedEquipmentTypes = values.split(',');
        //   }
        // } else {
        //   this.selectedEquipmentTypes = ["All"];
        // }

        if(params.has('materials')){
          const values = params.get('materials') as string;
          if(values.trim().length===0){
            this.selectedMaterials = ["Coal", "OB", 
            "Auxiliary"] ;
          } else {
            this.selectedMaterials = values.split(',');
          }
        } else {
          this.selectedMaterials = ["Coal", "OB", 
          "Auxiliary"] ;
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

  ngAfterViewInit() {
    // if(this.equipTypes){
    //   this.equipTypes.valueChange.asObservable().pipe(
    //     debounceTime(500), distinctUntilChanged()
    //   ).subscribe((e)=>{
    //     console.log(e);
    //     const selected = e.includes('All')? 'All' : e.join(",");

    //       this.router.navigate(['/dashboard'], { queryParams: 
    //         { equipmentTypes: selected},  
    //       queryParamsHandling: 'merge' });

    //   })
    // }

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
