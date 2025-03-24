import { formatDate } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output, SimpleChange } from '@angular/core';
import { take } from 'rxjs/operators';
import { DashboardService } from 'src/app/dashboard/dashboard.service';
import { find } from 'lodash';
import { ActivatedRoute, Router } from '@angular/router';
import * as moment from 'moment';

@Component({
  selector: 'app-direct-vs-card-widget',
  templateUrl: './direct-vs-card-widget.component.html',
  styleUrls: ['./direct-vs-card-widget.component.scss']
})
export class DirectVsCardWidgetComponent implements OnInit {
  @Input()
  public id!: any | undefined;
  @Input()
  public fromDate!: any;
  @Input()
  public toDate!: any;
  @Input()
  public equipmentTypes!: string[];
  @Input()
  public materials!: string[];

  @Input()
  public stations: any ;
  dialogOpened: boolean = false;

  @Output('onSelect')
  public onSelect = new EventEmitter<number>();

  public data: any;
  public direct: any = { value1: 0 };
  public card: any = { value1: 0 };

  public range = {
    start:new Date(new Date().getFullYear(), new Date().getMonth(), 1)
    ,end: new Date()
  };

  constructor(private dashboardService: DashboardService,
    private route: ActivatedRoute, private router: Router
    ) { }

  ngOnInit(): void {
  }
  ngOnChanges(changes: SimpleChange) {
    this.fetchData(
      this.id === null ? '' : this.id,
      this.fromDate,
      this.toDate);

  }
  onClick(layoutId:number){
    //this.onSelect.emit(layoutId);
    this.dialogOpened = true
  }

  onCardSelect(layoutId:any){
    console.log('oncardselct',layoutId);
    console.log('stations',this.stations[0]?.stationId);

    this.router.navigate(['/dashboard/all-transactions'], { queryParams:
      { cardType:layoutId,
        from: moment(this.fromDate).format('yyyy-MM-DD'),
        to:  moment(this.toDate).format('yyyy-MM-DD'),
        station:this.stations[0]?.stationId
      },
    queryParamsHandling: 'merge' });
  }

  private fetchData(siteId: any, fromDate: any, toDate: any) {
    this.dashboardService.fetchCardTypeConsumption(
      siteId ? siteId : '',
      this.stations,
      this.equipmentTypes,
      this.materials,
      formatDate(fromDate, 'yyyy-MM-dd', 'en_US'),
      formatDate(toDate, 'yyyy-MM-dd', 'en_US')

    )
      .pipe(take(1))
      .subscribe((res: any) => {
        setTimeout(() => {
          this.data = res;
          const direct = find(this.data, (item: any) => {
            return item.label === '2'
          });
          if(direct){
            this.direct = { ...direct, ...{ value1: (parseFloat(direct?.value1||0) / 1000).toFixed(2) } }
          } else {
            this.direct = { ...direct, ...{ value1:0 } }
          }

          const card = find(this.data, (item: any) => {
            return item.label === '1'
          });

          this.card = { ...card, ...{ value1: (parseFloat(card?.value1||0) / 1000).toFixed(2) } }
        });
      });
  }
}
