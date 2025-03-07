import {Component, OnInit, ViewChild} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {NavigatorFilterEvent} from '@progress/kendo-angular-charts';
import {MultiSelectComponent} from '@progress/kendo-angular-dropdowns';
import {NotificationService} from '@progress/kendo-angular-notification';
import {sortBy, groupBy, map} from 'lodash';
import * as moment from 'moment';
import {debounce, debounceTime, distinctUntilChanged, take} from 'rxjs/operators';
import {DashboardService} from 'src/app/dashboard/dashboard.service';

@Component({
    selector: 'app-dashboard1',
    templateUrl: './dashboard1.component.html',
    styleUrls: ['./dashboard1.component.scss']
})
export class Dashboard1Component implements OnInit {

    public sites: Array<{ id: string, name: string }> = [];
    public id!: string;
    public selectedSites: { id: string, name: string } = { id: '', name: '' }

    public contractors: Array<{ id: string, name: string }> = [
        {id: "1", name: "NMC"}
    ];

    public selectedContractors: any = [{id: "1", name: "NMC"}];
    public materialTypes: Array<string> = [
        "All",
        "Coal",
        "OB",
        "Auxiliary"
    ];

    public tagMapper(tags: any[]): any[] {
        console.log(tags);
        const selectedTags = tags.filter((ele) => ele.dtype === 'Bowser');
        console.log(selectedTags);
        const t = selectedTags.length < 3 ? selectedTags : [selectedTags];
        console.log(t);
        return t;
    }

    @ViewChild('equipTypes')
    equipTypes!: MultiSelectComponent;

    @ViewChild('materials')
    materials!: MultiSelectComponent;

    @ViewChild('stationsSelectField')
    stationsSelectField!: MultiSelectComponent;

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

    public stations1: Array<{ id: string, name: string, number: string }> = [
        {id: "", name: "All", number: ''}
    ];

    public stations: any = [];

    public selectedStations: Array<any> = [];
    public selectedEquipmentTypes: Array<string> = [];

    public selectedMaterials: Array<string> = ["Coal", "OB",
        "Auxiliary"]

    public maxDate!: Date;

    public range = {
        start: new Date(new Date().getFullYear(), new Date().getMonth(), 1)
        , end: new Date()
    };

    public fromDate: any = this.range.start;
    public toDate: any = this.range.end;

    button: any;

    showPopover: boolean | undefined;

    constructor(
        private dashboardService: DashboardService, private notificationService: NotificationService,
        private route: ActivatedRoute, private router: Router) {
    }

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

        const res: any = await this.dashboardService.getStationsData().pipe(take(1)).toPromise();
        //.subscribe(res => {
        const stations = res["content"].map((ele: any) => ({...ele, dtype: "Bowser"}));
        const result = groupBy(stations, ele => ele.customField2)
        const mappedStations = map(result, (v, k) => (
            {
                name: k,
                id: k,
                number: 'C:' + k,
                stations: v,
                dtype: "Contractor"
            }));
        // console.log(mappedStations);
        this.stations = [{'id': "All", "name": "All", "number": 'All', stations: mappedStations, dtype: "contractor"}]

        this.route.queryParamMap.subscribe((params) => {
                this.selectedStations = [];

                if (params.has('from') && params.has('to')) {
                    this.range = {
                        start: new Date(params.get('from') as string)//moment(params.get('from')).toDate()
                        , end: new Date(params.get('to') as string)
                    }
                    this.fromDate = this.range.start;
                    this.toDate = this.range.end;
                }

                if (params.has('equipmentTypes')) {
                    const values = params.get('equipmentTypes') as string;
                    if (values.trim().length === 0) {
                        this.selectedEquipmentTypes = ["All"];
                    } else {
                        this.selectedEquipmentTypes = values.split(',');
                    }
                } else {
                    this.selectedEquipmentTypes = ["All"];
                }


                if (params.has('materials')) {
                    const values = params.get('materials') as string;
                    if (values.trim().length === 0) {
                        this.selectedMaterials = ["Coal", "OB",
                            "Auxiliary"];
                    } else {
                        this.selectedMaterials = values.split(',');
                    }
                } else {
                    this.selectedMaterials = ["Coal", "OB",
                        "Auxiliary"];
                }

                if (params.has('contrators')) {
                    const values = params.get('contrators') as string;

                    const selected = values.split(',');
                    const contractors = mappedStations.filter((ele: any) => {
                        return selected.includes(ele.number);
                    });
                    this.selectedStations = [
                        ...this.selectedStations,
                        ...contractors,
                        ...(mappedStations.length === this.selectedStations.length) ?
                            [{'id': "All", "name": "All", "number": 'All', dtype: "Contractor"}] : []
                    ];

                }
                if (params.has('stations')) {
                    const values = params.get('stations') as string;
                    if (values.trim().length === 0) {
                        this.selectedStations = [{'id': "All", "name": "All", "number": 'All', dtype: "Contractor"}];
                    } else {
                        const selected = values.split(',');
                        this.selectedStations = [...this.selectedStations, ...stations.filter((ele: any) => {
                            return selected.includes(ele.number);
                        })];
                    }
                } else {
                    //this.selectedStations = [{ 'id': "All", "name": "All", "number":'All' }];
                }

                if(params.has('siteId')){
                  const value = params.get('siteId') as string;
                  if(value.trim().length===0) {
                    this.id = value;
                  }
                }
                console.log(this.selectedStations);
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
        if (this.equipTypes) {
            this.equipTypes.valueChange.asObservable().pipe(
                debounceTime(500), distinctUntilChanged()
            ).subscribe((e) => {
                const selected = e.includes('All') ? 'All' : e.join(",");
                this.router.navigate(['/dashboard'], {
                    queryParams:
                        {equipmentTypes: selected},
                    queryParamsHandling: 'merge'
                });

            })
        }

        if (this.materials) {
            this.materials.valueChange.asObservable().pipe(
                debounceTime(500), distinctUntilChanged()
            ).subscribe((e) => {
                const selected = e.includes('All') ? 'All' : e.join(",");
                this.router.navigate(['/dashboard'], {
                    queryParams:
                        {materials: selected},
                    queryParamsHandling: 'merge'
                });

            })
        }
        if (this.stationsSelectField) {
            this.stationsSelectField.valueChange.asObservable().pipe(
                debounceTime(500), distinctUntilChanged()
            ).subscribe((e) => {
                console.log("????", e);
                const selectedStations = e.filter(itm => itm.dtype === "Bowser").map(itm => itm.number);
                const selectedContractors = e.filter(itm => itm.dtype === "Contractor").map(itm => itm.number);
                const stations = selectedStations.includes('') ? '' : selectedStations.join(",");
                const contrators = selectedContractors.includes('') ? '' : selectedContractors.join(",");
                this.router.navigate(['/dashboard'], {
                    queryParams:
                        {stations: stations, contrators: contrators},
                    queryParamsHandling: 'merge'
                });

            })
        }
    }

    dateChanged(e: { from: Date, to: Date }) {
        this.router.navigate(['/dashboard'], {
            queryParams:
                {
                    from: moment(e.from).format('yyyy-MM-DD'),
                    to: moment(e.to).format('yyyy-MM-DD')
                },
            queryParamsHandling: 'merge'
        });
    }

    onSelectEquipmentType(e: string) {
        this.router.navigate(['/dashboard'], {
            queryParams:
                {equipmentTypes: e},
            queryParamsHandling: 'merge'
        });

    }

    onCardSelect(layoutId: any) {
        this.router.navigate(['/dashboard/all-transactions'], {
            queryParams:
                {
                    cardType: layoutId,
                    from: moment(this.range.start).format('yyyy-MM-DD'),
                    to: moment(this.range.end).format('yyyy-MM-DD')
                },
            queryParamsHandling: 'merge'
        });
    }

    onMaterialSelect(material: any) {
        this.router.navigate(['/dashboard'], {
            queryParams:
                {
                    materials: material,
                    from: moment(this.range.start).format('yyyy-MM-DD'),
                    to: moment(this.range.end).format('yyyy-MM-DD')
                },
            queryParamsHandling: 'merge'
        });
    }

    onSelectBowser(stationNumber: string) {
        this.router.navigate(['/dashboard'], {
            queryParams:
                {
                    stations: stationNumber,
                    from: moment(this.range.start).format('yyyy-MM-DD'),
                    to: moment(this.range.end).format('yyyy-MM-DD')
                },
            queryParamsHandling: 'merge'
        });

    }

    togglePopup() {
        this.showPopover = !this.showPopover;
    }

    onApply() {
        const currentDate = new Date();
        const startDate = moment(this.range.start).format('yyyy-MM-DD')
        const endDate = moment(this.range.end).format('yyyy-MM-DD')
        const futureDate = moment(currentDate).add(1, 'days').format('YYYY-MM-DD');

        if (startDate > endDate) {
            this.notificationService.show({
                content: 'End date should not be less than start date ',
                hideAfter: 1500,
                position: {horizontal: 'center', vertical: 'top'},
                animation: {type: 'fade', duration: 800},
                type: {style: 'error', icon: true}
            });
        } else if (futureDate <= endDate) {
            this.notificationService.show({
                content: 'Dates should not be in future',
                hideAfter: 1500,
                position: {horizontal: 'center', vertical: 'top'},
                animation: {type: 'fade', duration: 800},
                type: {style: 'error', icon: true}
            });
        } else {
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
