import { Component, OnInit, SimpleChange } from '@angular/core';

@Component({
  selector: 'app-consumption-stats-widget',
  templateUrl: './consumption-stats-widget.component.html',
  styleUrls: ['./consumption-stats-widget.component.scss']
})
export class ConsumptionStatsWidgetComponent implements OnInit {

  public data = [
    {
      series: "2023",
      w: 99,
      m: 999,
      fy: 9999,
      q: 999

    },
    {
      series: "2022",
      w: 99,
      m: 999,
      fy: 9999,
      q: 999

    }
  ]
  constructor() { }
  
  ngOnInit(): void {
  }
  ngOnChanges(changes: SimpleChange) {
  }

}
