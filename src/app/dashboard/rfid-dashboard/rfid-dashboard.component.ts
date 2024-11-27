import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { formatDate } from '@angular/common';
import { BreadCrumbItem } from '@progress/kendo-angular-navigation';
import { GridsterConfig, GridsterItem } from 'angular-gridster2';
import { take } from 'rxjs/operators';
import { DashboardService } from '../dashboard.service';
import * as moment from 'moment';
import { NotificationService } from '@progress/kendo-angular-notification';

@Component({
  selector: 'app-rfid-dashboard',
  templateUrl: './rfid-dashboard.component.html',
  styleUrls: ['./rfid-dashboard.component.scss']
})
export class RfidDashboardComponent1 implements OnInit {

  public disabledDates = (date: Date): boolean => {
    const today = new Date();
        return date > today;
      };

  date = new Date();
  public fromDateValue: Date = new Date(this.date.getFullYear(), this.date.getMonth(), 1);
  // public toDateValue: Date = new Date(this.date.getFullYear(), this.date.getMonth() + 1, 0);
  public toDateValue: Date = new Date();

  format = "d/M/yyyy";
  selectedSite: any;
  id = "All";
  siteId:any;
  public siteData: any;

  public form: FormGroup = new FormGroup({
    site: new FormControl({ 'id': "All", "name": "All" }, []),
    fromDate: new FormControl(this.fromDateValue, []),
    toDate: new FormControl(this.toDateValue, [])
  })
  fromDate: any;
  toDate: any;

  loggedInUserSitesId:any = [];
  loggedInuserSiteIdStrig:any;

  public breadCrumItems: BreadCrumbItem[] = [
    {
      text: "Home",
      title: "Home",
      icon: "home",
    },
    {
      text: "RFID Dashboard",
      title: "RFID Dashboard",
    }
  ]

  options!: GridsterConfig;
  dashboard: Array<GridsterItem> = []

  constructor(private dashboardService: DashboardService,
    private notificationService:NotificationService,
    ) { }

  ngOnInit(): void {
    this.options = {
      swap: true,
      maxCols: 12,
      extra_rows: 0,
      draggable: { enabled: true, }
    };
    this.dashboard = [
      { "x": 0, "y": 0, "cols": 6, "rows": 2 },
      { "x": 0, "y": 0, "cols": 6, "rows": 2 },
      { "x": 0, "y": 0, "cols": 6, "rows": 2 }
    ];

    this.dashboardService.getSitesData().pipe(take(1)).subscribe(res => {
      this.siteData = res;
      this.siteData = [...[{ 'id': "All", "name": "All" }, ...this.siteData]];

      res.forEach((element: any) => {
          this.loggedInUserSitesId.push(element.id);
      });
      this.loggedInuserSiteIdStrig = this.loggedInUserSitesId.toString()
    }, err => {
      console.log(err);
    })

    this.fromDate = formatDate(this.fromDateValue, 'yyyy-MM-dd', 'en_US');
    this.toDate = formatDate(this.toDateValue, 'yyyy-MM-dd', 'en_US');
  }

  public siteSelectionChange(site: any): void {
    this.selectedSite = site;
  }

  public resetFilter() {
    this.id = "All";
    this.fromDate = new Date(this.date.getFullYear(), this.date.getMonth(), 1);
    this.toDate = new Date(this.date.getFullYear(), this.date.getMonth() + 1, 0);
    this.form.patchValue({
      fromDate: this.fromDate,
      toDate: this.toDate
    })

    this.fromDate = formatDate(this.fromDate, 'yyyy-MM-dd', 'en_US');
    this.toDate = formatDate(this.toDate, 'yyyy-MM-dd', 'en_US');
    this.form.patchValue({
      fromDate: this.fromDate,
      toDate: this.toDate
    })
  }

  public filterDashboard() {
    let data = this.form.getRawValue();
    const currentDate = new Date();
    const startDate= formatDate(data.fromDate, 'yyyy-MM-dd', 'en_US')
    const endDate=formatDate(data.toDate, 'yyyy-MM-dd', 'en_US');
    const futureDate = moment(currentDate).add(1, 'days').format('YYYY-MM-DD');


    this.id = this.selectedSite?.id;
    if(this.id == undefined) {
      this.id = "All";
    }
    if(startDate > endDate){
      this.notificationService.show({
        content: 'End date should not be less than start date',
        hideAfter:1500,
        position: { horizontal: 'center', vertical: 'top' },
        animation: { type: 'fade', duration: 800 },
        type: { style: 'error', icon: true }
      });
      return;
    }
    else if (futureDate <= endDate) {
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
    this.toDate = formatDate(data.toDate, 'yyyy-MM-dd', 'en_US');
  }
}
