import { formatDate } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output, SimpleChange } from '@angular/core';
import { take } from 'rxjs/operators';
import { DashboardService } from 'src/app/dashboard/dashboard.service';
import { filter, find, reduce } from 'lodash';

@Component({
  selector: 'app-coal-vs-ob-widget',
  templateUrl: './coal-vs-ob-widget.component.html',
  styleUrls: ['./coal-vs-ob-widget.component.scss']
})
export class CoalVsOBWidgetComponent implements OnInit {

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

  @Output('onSelect')
  public onSelect = new EventEmitter<string>();
  public data: any;
  public coal: any = { value1: 0 };
  public ob: any = { value1: 0 };
  public other: any = {value1:0};
  public auxiliary: any = {value1:0};

  constructor(private dashboardService: DashboardService) { }

  ngOnInit(): void {
  }
  ngOnChanges(changes: SimpleChange) {
    this.fetchData(
      this.id == null ? '' : this.id,
      this.fromDate,
      this.toDate);

  }

  onClick(material:string){
    this.onSelect.emit(material);
  }

  private fetchData(siteId: any, fromDate: any, toDate: any) {
    this.dashboardService.fetchMaterialTypeConsumption(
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
          const coal = find(this.data, (item: any) => {
            return item.label === 'Coal'
          });
          this.coal = { ...coal, ...{ value1: (parseFloat(coal?.value1||0) / 1000).toFixed(2) } }

          const ob = find(this.data, (item: any) => {
            return item.label === 'OB'
          });
          this.ob = { ...ob, ...{ value1: (parseFloat(ob?.value1||0) / 1000).toFixed(2) } }

          const auxiliary = find(this.data, (item: any) => {
            return item.label === 'Auxiliary'
          });
          this.auxiliary = { ...auxiliary, ...{ value1: (parseFloat(auxiliary?.value1||0) / 1000).toFixed(2) } }

          const others = filter(this.data, (item)=>{ return item.label != 'Coal' && item.label != 'OB' && item.label != 'Auxiliary'})
          const othersValue = reduce(others, (sum, item)=>{ return sum + parseFloat(item?.value1||0)}, 0);
          this.other = {value1: (othersValue/1000).toFixed(2)};
        });
      });
  }

}
