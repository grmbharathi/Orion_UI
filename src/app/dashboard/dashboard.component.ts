import { Component, OnInit } from '@angular/core';
import { BreadCrumbItem } from '@progress/kendo-angular-navigation';
import { GridsterConfig, GridsterItem } from 'angular-gridster2';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { take } from 'rxjs/operators';
import { DashboardService } from './dashboard.service';
import { formatDate } from '@angular/common';
import { Workbook,WorkbookSheetColumn, WorkbookSheetRow,WorkbookSheetRowCell,WorkbookSheet } from "@progress/kendo-ooxml";
import { saveAs } from "@progress/kendo-file-saver";

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

  date = new Date();
  public fromDateValue: Date = new Date(this.date.getFullYear(), this.date.getMonth(), 1);
  public toDateValue: Date = new Date(this.date.getFullYear(), this.date.getMonth() + 1, 0);
  format = "d/M/yyyy";
  selectedSite: any = { 'id': "All", "name": "All" };
  id: any;
  siteId:any;
  public siteData: any;
  public form: FormGroup = new FormGroup({
    site: new FormControl({ 'id': "All", "name": "All" }, []),
    fromDate: new FormControl(this.fromDateValue, []),
    toDate: new FormControl(this.toDateValue, [])
  })
  fromDate: any;
  toDate: any;
  dashboardData: any;

  public breadCrumItems: BreadCrumbItem[] = [
    {
      text: "Home",
      title: "Home",
      icon: "home",
    },
    {
      text: "Dashboard",
      title: "Dashboard",
    }
  ]

  options!: GridsterConfig;
  dashboard: Array<GridsterItem> = []  

  constructor(private dashboardService: DashboardService) { }

  ngOnInit(): void {
    this.options = {
      swap: true,
      maxCols: 12,
      extra_rows: 0,
      draggable: { enabled: false, },
      resizable: {
        enabled: false
      },
    };
    this.dashboard = [
      { "x": 0, "y": 0, "cols": 12, "rows": 1 },
      { "x": 0, "y": 0, "cols": 4, "rows": 4 },
      { "x": 0, "y": 0, "cols": 8, "rows": 4 },
      { "x": 0, "y": 0, "cols": 8, "rows": 4 },
      { "x": 0, "y": 0, "cols": 4, "rows": 4 },
      { "x": 0, "y": 0, "cols": 12, "rows": 4 },


      { "x": 0, "y": 0, "cols": 6, "rows": 4 },
      { "x": 0, "y": 0, "cols": 6, "rows": 4 }
    ];
    this.dashboardService.getSitesData().pipe(take(1)).subscribe(res => {
      this.siteData = res;
      this.siteData = [...[{ 'id': "All", "name": "All" }, ...this.siteData]];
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
    console.log(this.fromDate, this.toDate);
  }

  public filterDashboard() {
    this.id = this.selectedSite?.id;
    if(this.id == undefined) {
      this.id = "All";
    }

    let data = this.form.getRawValue();
    this.fromDate = formatDate(data.fromDate, 'yyyy-MM-dd', 'en_US');
    this.toDate = formatDate(data.toDate, 'yyyy-MM-dd', 'en_US');
  } 

  summaryWiseResponse:any;
  summaryWiseCells:any = [];

  siteWiseResponse:any;
  dieselConsumptionSiteWiseCells:any = [];

  bowserWiseResponse:any;
  dieselConsumptionBowserWiseCells:any = [];
  
  terminalWiseResponse:any;
  dieselConsumptionTerminalwiseCells:any = [];

  stationToVehicleDayWiseResponse:any;
  ftmStationToVehicleDayWiseCells:any = [];

  stationToBowserMonthWiseResponse:any;
  ftmStationToBowserMonthWiseCells:any = [];

  bowserToVehicleMonthWiseResponse:any;
  ftmBowserToVehicleMonthWiseCells:any = [];
  loading:boolean = false
  public exportNewWorkbook(): void {
    this.loading = true;
    this.dashboardService.getDashboardData(this.id=='All'?'':this.id, this.fromDate, this.toDate).pipe(take(1)).subscribe(res => {
      this.dashboardData = res;
        // summary widget
      this.getSummaryWidgetResponse(this.dashboardData);

      // dieselConsumptionSiteWiseResponse
      this.getDieselConsumptionSiteWiseResponse(this.dashboardData);
      
      // dieselConsumptionBowserWiseResponse
      this.getDieselConsumptionBowserWiseResponse(this.dashboardData);

      // Diesel Consumption Terminal Wise Response 
      this.getDieselConsumptionTerminalWiseResponse(this.dashboardData);

      // ftmStationToVehicleDayWiseResponse
      //this.getFTMStationToVehicleDayWiseResponse(this.dashboardData);

      // ftmStationToBowserMonthWiseResponse
      ///this.getFTMStationToBowserMonthWiseResponse(this.dashboardData);

      // ftmBowserToVehicleMonthWiseResponse
      ///this.getFTMBowserToVehicleMonthWiseResponse(this.dashboardData);

      this.exportWorkBook();
      this.loading = false;

    }, err => {
      console.log(err);
    })
  }

  private exportWorkBook(){
    const workbook = new Workbook({
      sheets: <WorkbookSheet[]>[
        {
          columns: <WorkbookSheetColumn[]>[
            { autoWidth: true },
            { autoWidth: true },
          ],
          name: "Summary",
          rows: <WorkbookSheetRow[]>this.summaryWiseCells,
        },
        {
          columns: <WorkbookSheetColumn[]>[
            { autoWidth: true },
            { autoWidth: true },
          ],
          name: "Diesel Consumption Site Wise",
          rows: <WorkbookSheetRow[]>this.dieselConsumptionSiteWiseCells,
        },
        {
          columns: <WorkbookSheetColumn[]>[
            { autoWidth: true },
            { autoWidth: true },
          ],
          name: "Sites Summary",
          rows: <WorkbookSheetRow[]>this.getSiteStatsCells(this.dashboardData),
        },
        {
          columns: <WorkbookSheetColumn[]>[
            { autoWidth: true },
            { autoWidth: true },
          ],
          name: "Sitewise Total Cards",
          rows: <WorkbookSheetRow[]>this.getSiteCardsCells(this.dashboardData),
        },
        {
          columns: <WorkbookSheetColumn[]>[
            { autoWidth: true },
            { autoWidth: true },
          ],
          name: "Sitewise Total Terminals",
          rows: <WorkbookSheetRow[]>this.getSiteTerminalsCells(this.dashboardData),
        },
        {
          columns: <WorkbookSheetColumn[]>[
            { autoWidth: true },
            { autoWidth: true },
          ],
          name: "Sites' 3 Month Consumption",
          rows: <WorkbookSheetRow[]>this.getSiteWiseMonthWiseCells(this.dashboardData),
        },
        {
          columns: <WorkbookSheetColumn[]>[
            { autoWidth: true },
            { autoWidth: true },
          ],
          name: "Diesel Consumption Bowser Wise",
          rows: <WorkbookSheetRow[]>this.dieselConsumptionBowserWiseCells,
        },
        {
          columns: <WorkbookSheetColumn[]>[
            { autoWidth: true },
            { autoWidth: true },
          ],
          name: "Diesel Consumption Terminal Wise",
          rows: <WorkbookSheetRow[]>this.dieselConsumptionTerminalwiseCells,
        }
      ],
    });
    workbook.toDataURL().then((dataUrl) => {
      saveAs(dataUrl, "Dashboard.xlsx");
    });
  }

  private getSummaryWidgetResponse(dashboardResponse:any){
    this.summaryWiseCells = [];
    this.setHeaderForSummaryWise();
    this.summaryWiseResponse = dashboardResponse?.summaryWidgetResponse;
    // this.summaryWiseResponse = {"distributionFromBowsersCount":[442998.37],"receivedInAllVehiclesCount":[173022.94],"distributedFromDieselStationCount":[320960.20]}
    let summaryData = {
        cells: <WorkbookSheetRowCell[]>[
          { value: this.summaryWiseResponse?.stationToVehicle },
          { value: this.summaryWiseResponse?.bowserToVehicle  },
          { value: this.summaryWiseResponse?.stockTransfer },
          { value: this.summaryWiseResponse?.stockTransferFromBowsers },
          { value: this.summaryWiseResponse?.totalComsumption }            
        ],
    }
    this.summaryWiseCells.push(summaryData);    
  }

  private getDieselConsumptionSiteWiseResponse(dashboardResponse:any){
    this.dieselConsumptionSiteWiseCells = [];
    this.setHeaderForDieselConsumptionSiteWise();
    this.siteWiseResponse = dashboardResponse?.dieselConsumptionSiteWiseResponse;
    // this.siteWiseResponse = [{"label":"HZL  RA MINES","value2":null,"value1":"121508.50","label2":null},{"label":"HZL Kayad Mines","value2":null,"value1":"11126.60","label2":null},{"label":"HZL RD MINES","value2":null,"value1":"31040.92","label2":null},{"label":"HZL SK Mines","value2":null,"value1":"106442.89","label2":null},{"label":"HZL ZAWAR MINES","value2":null,"value1":"50841.29","label2":null}];
    for (let i = 0; i < this.siteWiseResponse?.length; i++) {
      let data = {
        cells: <WorkbookSheetRowCell[]>[
          { value: this.siteWiseResponse[i].label },
          { value: parseFloat(this.siteWiseResponse[i].value1) }
        ],
      }
      this.dieselConsumptionSiteWiseCells.push(data);
    }
  }

  private getSiteStatsCells(dashboardResponse:any){
    let siteStatsResponse = dashboardResponse?.siteStatsResponse;
    // this.siteWiseResponse = [{"label":"HZL  RA MINES","value2":null,"value1":"121508.50","label2":null},{"label":"HZL Kayad Mines","value2":null,"value1":"11126.60","label2":null},{"label":"HZL RD MINES","value2":null,"value1":"31040.92","label2":null},{"label":"HZL SK Mines","value2":null,"value1":"106442.89","label2":null},{"label":"HZL ZAWAR MINES","value2":null,"value1":"50841.29","label2":null}];
    let cells: WorkbookSheetRow[] = [];
    
    cells.push(...this.getHeaderForSiteStats());
    for (let i = 0; i < siteStatsResponse?.length; i++) {
      let data:WorkbookSheetRow = {
        cells: <WorkbookSheetRowCell[]>[
          { value: siteStatsResponse[i].siteName },
          { value: parseFloat(siteStatsResponse[i].stationToAssets) },
          { value: parseFloat(siteStatsResponse[i].bowsersToAssets) },
          { value: parseFloat(siteStatsResponse[i].stationToBowsers) },
          { value: parseFloat(siteStatsResponse[i].bowsersToBowsers) },
          { value: parseFloat(siteStatsResponse[i].totalConsumption) }
        ],
      }
      cells.push(data);
    }
    return cells;
  }

  private getSiteCardsCells(dashboardResponse:any){
    let siteStatsResponse = dashboardResponse?.siteCards;
    // this.siteWiseResponse = [{"label":"HZL  RA MINES","value2":null,"value1":"121508.50","label2":null},{"label":"HZL Kayad Mines","value2":null,"value1":"11126.60","label2":null},{"label":"HZL RD MINES","value2":null,"value1":"31040.92","label2":null},{"label":"HZL SK Mines","value2":null,"value1":"106442.89","label2":null},{"label":"HZL ZAWAR MINES","value2":null,"value1":"50841.29","label2":null}];
    let cells: WorkbookSheetRow[] = [];
    let headerCells:WorkbookSheetRow[] = [
      {
        cells: <WorkbookSheetRowCell[]>[
          { 
            value: "Sitewise Total Cards" 
          }
        ],
      },
      {
        cells: <WorkbookSheetRowCell[]>[
          { 
            value: "" 
          }
        ],
      },
      {
        cells: <WorkbookSheetRowCell[]>[
          { 
            value: "Site" // label
          },
          { 
            value: "Total RFIDs"  // value1
          }
          
        ],
      }
    ];

    cells.push(...headerCells);

    for (let i = 0; i < siteStatsResponse?.length; i++) {
      let data:WorkbookSheetRow = {
        cells: <WorkbookSheetRowCell[]>[
          { value: siteStatsResponse[i].label },
          { value: parseFloat(siteStatsResponse[i].value1) }
        ],
      }
      cells.push(data);
    }
    return cells;
  }


  private getSiteTerminalsCells(dashboardResponse:any){
    let siteStatsResponse = dashboardResponse?.siteTerminals;
    // this.siteWiseResponse = [{"label":"HZL  RA MINES","value2":null,"value1":"121508.50","label2":null},{"label":"HZL Kayad Mines","value2":null,"value1":"11126.60","label2":null},{"label":"HZL RD MINES","value2":null,"value1":"31040.92","label2":null},{"label":"HZL SK Mines","value2":null,"value1":"106442.89","label2":null},{"label":"HZL ZAWAR MINES","value2":null,"value1":"50841.29","label2":null}];
    let cells: WorkbookSheetRow[] = [];
    let headerCells:WorkbookSheetRow[] = [
      {
        cells: <WorkbookSheetRowCell[]>[
          { 
            value: "Terminals" 
          }
        ],
      },
      {
        cells: <WorkbookSheetRowCell[]>[
          { 
            value: "" 
          }
        ],
      },
      {
        cells: <WorkbookSheetRowCell[]>[
          { 
            value: "Site" // label
          },
          { 
            value: "Total Terminals"  // value1
          }
          
        ],
      }
    ];

    cells.push(...headerCells);

    for (let i = 0; i < siteStatsResponse?.length; i++) {
      let data:WorkbookSheetRow = {
        cells: <WorkbookSheetRowCell[]>[
          { value: siteStatsResponse[i].label },
          { value: parseFloat(siteStatsResponse[i].value1) }
        ],
      }
      cells.push(data);
    }
    return cells;
  }
  private getSiteWiseMonthWiseCells(dashboardResponse:any){
    let siteWiseMonthWiseResponse = dashboardResponse?.siteMonthWiseResponse;
    // this.siteWiseResponse = [{"label":"HZL  RA MINES","value2":null,"value1":"121508.50","label2":null},{"label":"HZL Kayad Mines","value2":null,"value1":"11126.60","label2":null},{"label":"HZL RD MINES","value2":null,"value1":"31040.92","label2":null},{"label":"HZL SK Mines","value2":null,"value1":"106442.89","label2":null},{"label":"HZL ZAWAR MINES","value2":null,"value1":"50841.29","label2":null}];
    let cells: WorkbookSheetRow[] = [];
    cells.push(...this.getHeaderForSiteWiseMonthWise());
    for (let i = 0; i < siteWiseMonthWiseResponse?.length; i++) {
      let data:WorkbookSheetRow = {
        cells: <WorkbookSheetRowCell[]>[
          { value: siteWiseMonthWiseResponse[i].label },
          { value: siteWiseMonthWiseResponse[i].value1 },
          { value: parseFloat(siteWiseMonthWiseResponse[i].value2) }
        ],
      }
      cells.push(data);
    }
    return cells;
  }

  private getDieselConsumptionBowserWiseResponse(dashboardResponse:any){
    this.dieselConsumptionBowserWiseCells = [];
    this.setHeaderForDieselConsumptionBowserWise();
    this.bowserWiseResponse = dashboardResponse?.dieselConsumptionBowserWiseResponse;
    // this.bowserWiseResponse = [{"value2":"2027.35","value1":"4623.83","label":"Kayad FB01"},{"value2":"8452.70","value1":"9010.10","label":"MM02-TL"},{"value2":"5033.85","value1":"5073.10","label":"MM03-TL"},{"value2":"31684.80","value1":"22055.40","label":"RA FB 06"},{"value2":"7930.90","value1":"8230.30","label":"RA FB 08"},{"value2":"13700.70","value1":"12702.00","label":"RA FB 10 KL"},{"value2":"7744.50","value1":"10802.21","label":"RMU-DBTANK-1"},{"value2":"5714.10","value1":"5830.32","label":"RMU-DBTANK-2"},{"value2":"7539.60","value1":"9608.00","label":"SK MB 01"},{"value2":"16895.23","value1":"23308.80","label":"SK MB 03"},{"value2":"14519.95","value1":"14879.90","label":"SK MB 04"},{"value2":"1429.41","value1":"1822.50","label":"SK MB 05"}];
    for (let i = 0; i < this.bowserWiseResponse?.length; i++) {
      let data = {
        cells: <WorkbookSheetRowCell[]>[
          { value: this.bowserWiseResponse[i].label },
          { value: parseFloat(this.bowserWiseResponse[i].value1) },
          { value: parseFloat(this.bowserWiseResponse[i].value2) },
        ],
      }
      this.dieselConsumptionBowserWiseCells.push(data);
    }
  }

  private getDieselConsumptionTerminalWiseResponse(dashboardResponse:any){
    this.dieselConsumptionTerminalwiseCells = [];
    this.setHeaderForDieselConsumptionTerminalwise();
    // this.terminalWiseResponse = [{"label":"CS 01","value2":null,"value1":"17582.32","label2":null},{"label":"FMS 360 KL","value2":null,"value1":"68192.10","label2":null},{"label":"FS BALARIYA","value2":null,"value1":"0.00","label2":null},{"label":"Inward & TopLoad","value2":null,"value1":"34074.00","label2":null},{"label":"Kayad FS","value2":null,"value1":"9099.25","label2":null},{"label":"N BAROI FS","value2":null,"value1":"1978.31","label2":null},{"label":"SK FTSK","value2":null,"value1":"61765.80","label2":null},{"label":"Zawarmala FS","value2":null,"value1":"1302.43","label2":null}];
    this.terminalWiseResponse = dashboardResponse?.dieselConsumptionTerminalWiseResponse;
      for (let i = 0; i < this.terminalWiseResponse?.length; i++) {
        let data = {
          cells: <WorkbookSheetRowCell[]>[
            { value: this.terminalWiseResponse[i].label },
            { value: parseFloat(this.terminalWiseResponse[i].value1) }
          ],
        }
        this.dieselConsumptionTerminalwiseCells.push(data);
      }      
  }


  private getFTMStationToBowserMonthWiseResponse(dashboardResponse:any){
    this.ftmStationToBowserMonthWiseCells = [];
    this.setHeaderForFTMStationToBowserMonthWise();
    // this.stationToBowserMonthWiseResponse =  [{"label":"Kayad FB01","value2":"4623.83","value1":"2022-05","label2":"May"},{"label":"MM02-TL","value2":"9010.10","value1":"2022-05","label2":"May"},{"label":"MM03-TL","value2":"5073.10","value1":"2022-05","label2":"May"},{"label":"RA FB 06","value2":"22055.40","value1":"2022-05","label2":"May"},{"label":"RA FB 08","value2":"8230.30","value1":"2022-05","label2":"May"},{"label":"RA FB 10 KL","value2":"12702.00","value1":"2022-05","label2":"May"},{"label":"RMU-DBTANK-1","value2":"10802.21","value1":"2022-05","label2":"May"},{"label":"RMU-DBTANK-2","value2":"5830.32","value1":"2022-05","label2":"May"},{"label":"SK MB 01","value2":"9608.00","value1":"2022-05","label2":"May"},{"label":"SK MB 03","value2":"23308.80","value1":"2022-05","label2":"May"},{"label":"SK MB 04","value2":"14879.90","value1":"2022-05","label2":"May"},{"label":"SK MB 05","value2":"1822.50","value1":"2022-05","label2":"May"}];

    this.stationToBowserMonthWiseResponse = dashboardResponse?.ftmStationToBowserMonthWiseResponse;
      for (let i = 0; i < this.stationToBowserMonthWiseResponse?.length; i++) {
        let data = {
          cells: <WorkbookSheetRowCell[]>[
            { value: this.stationToBowserMonthWiseResponse[i].label },
            { value: parseFloat(this.stationToBowserMonthWiseResponse[i].value2) }            
          ],
        }
        this.ftmStationToBowserMonthWiseCells.push(data);
      } 
  }

  private getFTMBowserToVehicleMonthWiseResponse(dashboardResponse:any){
    this.ftmBowserToVehicleMonthWiseCells = [];
    this.setHeaderForFTMBowserToVehicleMonthWise();
    this.bowserToVehicleMonthWiseResponse = dashboardResponse?.ftmBowserToVehicleMonthWiseResponse;
    // this.bowserToVehicleMonthWiseResponse = [{"label":"DB 01","value2":"7744.50","value1":"2022-05","label2":"May"},{"label":"DB 02","value2":"5714.10","value1":"2022-05","label2":"May"},{"label":"FB01","value2":"2027.35","value1":"2022-05","label2":"May"},{"label":"N BAROI MM02","value2":"8452.70","value1":"2022-05","label2":"May"},{"label":"N BAROI MM03","value2":"5033.85","value1":"2022-05","label2":"May"},{"label":"RA FB 06","value2":"31684.80","value1":"2022-05","label2":"May"},{"label":"RA FB 08","value2":"7930.90","value1":"2022-05","label2":"May"},{"label":"RA FB 10 KL","value2":"13700.70","value1":"2022-05","label2":"May"},{"label":"SK MB 01","value2":"7539.60","value1":"2022-05","label2":"May"},{"label":"SK MB 03","value2":"16895.23","value1":"2022-05","label2":"May"},{"label":"SK MB 04","value2":"14519.95","value1":"2022-05","label2":"May"},{"label":"SK MB 05","value2":"1429.41","value1":"2022-05","label2":"May"},{"label":"SK MB 11","value2":"4292.90","value1":"2022-05","label2":"May"}];

      for (let i = 0; i < this.bowserToVehicleMonthWiseResponse?.length; i++) {
        let data = {
          cells: <WorkbookSheetRowCell[]>[
            { value: this.bowserToVehicleMonthWiseResponse[i].label },
            { value: parseFloat(this.bowserToVehicleMonthWiseResponse[i].value2) }
          ],
        }
        this.ftmBowserToVehicleMonthWiseCells.push(data);
      } 
  }

  setHeaderForSummaryWise(){
    this.summaryWiseCells = [
      {
        cells: <WorkbookSheetRowCell[]>[
          { 
            value: "SUMMARY" 
          }
        ],
      },
      {
        cells: <WorkbookSheetRowCell[]>[
          { 
            value: "" 
          }
        ],
      },
      {
        cells: <WorkbookSheetRowCell[]>[
          { value: "STATION TO ASSETS" },
          { value: "BOWSERS TO ASSETS" },
          { value: "STATIONS TO BOWSERS" },
          { value: "BOWSERS TO BOWSERS" },
          { value: "TOTAL CONSUMPTION" },
        ],
      }
    ];
  }

  setHeaderForDieselConsumptionSiteWise(){
    this.dieselConsumptionSiteWiseCells = [
      {
        cells: <WorkbookSheetRowCell[]>[
          { 
            value: "DIESEL CONSUMPTION SITE WISE" 
          }
        ],
      },
      {
        cells: <WorkbookSheetRowCell[]>[
          { 
            value: "" 
          }
        ],
      },
      {
        cells: <WorkbookSheetRowCell[]>[
          { 
            value: "SITE NAME" // label
          },
          { 
            value: "QUANTITY"  // value1
          }
        ],
      }
    ];
  }

  setHeaderForDieselConsumptionBowserWise(){
    this.dieselConsumptionBowserWiseCells = [
      {
        cells: <WorkbookSheetRowCell[]>[
          { 
            value: "DIESEL CONSUMPTION BOWSER WISE" 
          }
        ],
      },
      {
        cells: <WorkbookSheetRowCell[]>[
          { 
            value: "" 
          }
        ],
      },
      {
        cells: <WorkbookSheetRowCell[]>[
          { 
            value: "BOWSER NAME" // label
          },
          { 
            value: "RECEIVED"  // value1
          },
          { 
            value: "CONSUMED"  // value2
          }
        ],
      }
    ];
  }
  
  setHeaderForDieselConsumptionTerminalwise(){
    this.dieselConsumptionTerminalwiseCells = [
      {
        cells: <WorkbookSheetRowCell[]>[
          { 
            value: "DIESEL CONSUMPTION TERMINAL WISE" 
          }
        ],
      },
      {
        cells: <WorkbookSheetRowCell[]>[
          { 
            value: "" 
          }
        ],
      },
      {
        cells: <WorkbookSheetRowCell[]>[
          { 
            value: "TERMINAL DESCRIPTION" // label
          },
          { 
            value: "QUANTITY"  // value1
          }
        ],
      }
    ];
  }


  setHeaderForFTMStationToBowserMonthWise(){
    this.ftmStationToBowserMonthWiseCells = [
      {
        cells: <WorkbookSheetRowCell[]>[
          { 
            value: "FTM STATION TO BOWSER" 
          }
        ],
      },
      {
        cells: <WorkbookSheetRowCell[]>[
          { 
            value: "" 
          }
        ],
      },
      {
        cells: <WorkbookSheetRowCell[]>[
          { 
            value: "BOWSER NAME" // label
          },
          { 
            value: "QUANTITY"  // value2
          }        
        ],
      }
    ];
  }

  setHeaderForFTMBowserToVehicleMonthWise(){
    this.ftmBowserToVehicleMonthWiseCells =  [
      {
        cells: <WorkbookSheetRowCell[]>[
          { 
            value: "FTM BOWSER TO VEHICLE" 
          }
        ],
      },
      {
        cells: <WorkbookSheetRowCell[]>[
          { 
            value: "" 
          }
        ],
      },
      {
        cells: <WorkbookSheetRowCell[]>[
          { 
            value: "TERMINAL DESCRIPTION" // label
          },
          { 
            value: "QUANTITY"  // value2
          },
          
        ],
      }
    ];
  }

  getHeaderForSiteWiseMonthWise():WorkbookSheetRow[]{
    return  [
      {
        cells: <WorkbookSheetRowCell[]>[
          { 
            value: "Sites' 3 Month Consumption" 
          }
        ],
      },
      {
        cells: <WorkbookSheetRowCell[]>[
          { 
            value: "" 
          }
        ],
      },
      {
        cells: <WorkbookSheetRowCell[]>[
          { 
            value: "Site Name" // label
          },
          { 
            value: "Month Year"  // value1
          },
          { 
            value: "Consumption"  // value2
          }
          
        ],
      }
    ];
  }

  getHeaderForSiteStats(): WorkbookSheetRow[]{
    return  [
      {
        cells: <WorkbookSheetRowCell[]>[
          { 
            value: "Site Summary" 
          }
        ],
      },
      {
        cells: <WorkbookSheetRowCell[]>[
          { 
            value: "" 
          }
        ],
      },
      {
        cells: <WorkbookSheetRowCell[]>[
          { 
            value: "Site Name" // label
          },
          { 
            value: "Station To Assets"  // value1
          },
          { 
            value: "Bowsers To Assets"  // value2
          },
          { 
            value: "Station To Bowsers"  // value2
          },
          { 
            value: "Bowsers To Bowsers"  // value2
          },
          { 
            value: "Total Consumption"  // value2
          }
          
        ],
      }
    ];
  }
}