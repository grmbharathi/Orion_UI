import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Injectable, ViewContainerRef } from '@angular/core';
import { NotificationService } from '@progress/kendo-angular-notification';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { Sort, SearchQueryParam } from '../core/api.types';
import { take } from 'rxjs/operators';
import { uniqBy, reduce, keys } from 'lodash';
import { AppConfigService } from '../app-config.service';
import { SortDescriptor } from '@progress/kendo-data-query';

@Injectable({
  providedIn: 'root'
})

export class DashboardService {

  constructor(private http: HttpClient,
    private configService:AppConfigService,
    private notificationService: NotificationService) { }

  private handleError(err: HttpErrorResponse) {
    return throwError(err.status);
  }

  public sizeForExcelExport = this.configService.sizeForExport;

  getAllTransactions(siteInputId: string, stationNumber:any,terminalNumber:any,fromDate: any, toDate: any,query: string, size: any, page: any, sort: SortDescriptor[], filters: Array<SearchQueryParam>) {
    console.log(sort);
    let apiParams: HttpParams = new HttpParams();
    apiParams = apiParams.set("size", size);
    apiParams = apiParams.set("page", page);
    if (sort != undefined) {
      apiParams = apiParams.set("sort", sort[0].field + ',' + sort[0].dir);
    }
    filters.forEach(f => {
      apiParams = apiParams.set(f.queryKey, f.queryValue);
    })

    let siteId = ''
    if (siteInputId) {
      siteId = '&siteId.eq=' + siteInputId;
    }
    let station = '';
    if (stationNumber) {
      station = '&stationNumber.eq=' + stationNumber;
    }

    let terminal = '';
    if (terminalNumber) {
      terminal = '&terminalNumber.eq=' + terminalNumber
    }

    return this.http.get<any>
      (this.configService.SERVER_API_URL + '/dashboards/all-transactions?fromDate=' + fromDate
       + '&toDate=' + toDate
       + siteId
       + station
       + terminal
       + '&query=' + query, { params: apiParams })
  }

  apiErrorNotification(appendTo: ViewContainerRef | undefined, message: any) {
    this.notificationService.show({
      content: message,
      appendTo: appendTo,
      hideAfter: 800,
      position: { horizontal: 'center', vertical: 'top' },
      animation: { type: 'fade', duration: 400 },
      type: { style: 'error', icon: true }
    });
  }

  getRFIDReconcilation(siteId: string, fromDate: any, toDate: any, query: string, size: any, page: any,
    sort: Sort,
    siteIds : any,
    filters: Array<SearchQueryParam>) {
    let apiParams: HttpParams = new HttpParams();
    apiParams = apiParams.set("size", size);
    apiParams = apiParams.set("page", page);
    if (sort != undefined) {
      apiParams = apiParams.set("sort", sort.field + ',' + sort.dir);
    }
    filters.forEach(f => {
      apiParams = apiParams.set(f.queryKey, f.queryValue);
    })

    if (siteId === undefined || siteId === null) {
      return this.http.get<any>
        (this.configService.SERVER_API_URL + '/rfidrequests/dashboard/rfid-issued-top-list/All' +
          '?fromDate=' + fromDate + 'T00:00:00Z' + '&toDate=' + toDate + 'T23:59:59Z'
          + '&siteIds='+siteIds
          + '&query=' + query, { params: apiParams })
        .pipe(
          catchError(this.handleError)
        )
    } else {
      return this.http.get<any>
        (this.configService.SERVER_API_URL + '/rfidrequests/dashboard/rfid-issued-top-list/' + siteId +
          '?fromDate=' + fromDate + 'T00:00:00Z' + '&toDate=' + toDate + 'T23:59:59Z'
          + '&siteIds='+siteIds
          + '&query=' + query, { params: apiParams })
        .pipe(
          catchError(this.handleError)
        )
    }
  }

  getApprovalRFIDList(siteId: string, fromDate: any, toDate: any, query: string, size: any, page: any,
    sort: Sort,
    siteIds : any,
    filters: Array<SearchQueryParam>) {
    let apiParams: HttpParams = new HttpParams();
    apiParams = apiParams.set("size", size);
    apiParams = apiParams.set("page", page);
    if (sort != undefined) {
      apiParams = apiParams.set("sort", sort.field + ',' + sort.dir);
    }
    filters.forEach(f => {
      apiParams = apiParams.set(f.queryKey, f.queryValue);
    })
    if (siteId == undefined || siteId == null) {
      return this.http.get<any>
        (this.configService.SERVER_API_URL + '/rfidrequests/dashboard/rfid-for-approval-top-list/All' +
          '?fromDate=' + fromDate + 'T00:00:00Z' + '&toDate=' + toDate + 'T23:59:59Z'
          + '&siteIds='+siteIds
          + '&query=' + query, { params: apiParams })
        .pipe(
          catchError(this.handleError)
        )
    } else {
      return this.http.get<any>
        (this.configService.SERVER_API_URL + '/rfidrequests/dashboard/rfid-for-approval-top-list/' + siteId +
          '?fromDate=' + fromDate + 'T00:00:00Z' + '&toDate=' + toDate + 'T23:59:59Z'
          + '&siteIds='+siteIds
          + '&query=' + query, { params: apiParams })
        .pipe(
          catchError(this.handleError)
        )
    }
  }

  getAuthorisationRFIDList(siteId: string, fromDate: any, toDate: any, query: string, size: any, page: any,
    sort: Sort,
    siteIds : any,
    filters: Array<SearchQueryParam>) {
    let apiParams: HttpParams = new HttpParams();
    apiParams = apiParams.set("size", size);
    apiParams = apiParams.set("page", page);
    if (sort != undefined) {
      apiParams = apiParams.set("sort", sort.field + ',' + sort.dir);
    }
    filters.forEach(f => {
      apiParams = apiParams.set(f.queryKey, f.queryValue);
    })
    if (siteId == undefined || siteId == null) {
      return this.http.get<any>
        (this.configService.SERVER_API_URL + '/rfidrequests/dashboard/rfid-for-approved-top-list/All' +
          '?fromDate=' + fromDate + 'T00:00:00Z'+ '&toDate=' + toDate + 'T23:59:59Z'
          + '&siteIds='+siteIds
          + '&query=' + query, { params: apiParams })
        .pipe(
          catchError(this.handleError)
        )
    } else {
      return this.http.get<any>
        (this.configService.SERVER_API_URL + '/rfidrequests/dashboard/rfid-for-approved-top-list/' + siteId +
          '?fromDate=' + fromDate + 'T00:00:00Z'+ '&toDate=' + toDate + 'T23:59:59Z' +
          '&siteIds='+siteIds +
          '&query=' + query, { params: apiParams })
        .pipe(
          catchError(this.handleError)
        )
    }
  }

  getSitesData() {
    return this.http.get<any>(this.configService.SERVER_API_URL + '/users/loggedInUserSites')
  }

  getStationsData(){
    return this.http.get<any>(this.configService.SERVER_API_URL + '/stations?query=&size=5000000&page=0')
  }

  getTerminalsData(){
    return this.http.get<any>(this.configService.SERVER_API_URL + '/terminals?query=&size=5000000&page=0')
  }

  fetchCardsBySiteAndMonth(siteId: string, fromDate: any, toDate: any): Observable<AggregateValue[]> {
    if (siteId == undefined || siteId == null) {
      return this.http.get<any>(this.configService.SERVER_API_URL + '/dashboard/widget/cards-site-monthwise?siteId='
      +'&fromDate=' + fromDate + 'T00:00:00Z' +'&toDate=' + toDate+ 'T23:59:59Z')
    } else {
      return this.http.get<any>(this.configService.SERVER_API_URL + '/dashboard/widget/cards-site-monthwise?siteId='+siteId
      +'&fromDate=' + fromDate + 'T00:00:00Z' +  '&toDate=' + toDate+ 'T23:59:59Z')
    }
  }

  fetchDieselConsumptionSiteWise(siteId: string, fromDate: any, toDate: any): Observable<AggregateValue[]> {
    if (siteId == undefined || siteId == null) {
      return this.http.get<any>(this.configService.SERVER_API_URL + '/dashboard/widget/diesel-consumption-site-wise?siteId='
      +'&fromDate=' + fromDate + 'T00:00:00Z' + '&toDate=' + toDate+ 'T23:59:59Z');
    } else {
      return this.http.get<any>(this.configService.SERVER_API_URL + '/dashboard/widget/diesel-consumption-site-wise?siteId='+siteId
      +'&fromDate=' + fromDate + 'T00:00:00Z' +  '&toDate=' + toDate+ 'T23:59:59Z');
    }
  }
  fetchSiteStats(siteId: string, fromDate: any, toDate: any): Observable<any[]> {
    return this.http.get<any>(this.configService.SERVER_API_URL + '/dashboard/widget/site-stats?siteId='+siteId
    +'&fromDate=' + fromDate + 'T00:00:00Z' +  '&toDate=' + toDate+ 'T23:59:59Z');

  }

  fetchTotalDelivery(siteId: string, fromDate: any, toDate: any): Observable<any[]> {
    return this.http.get<any>(this.configService.SERVER_API_URL + '/dashboard/widget/total-delivery?siteId='+siteId
    +'&fromDate=' + fromDate + 'T00:00:00Z' +  '&toDate=' + toDate+ 'T23:59:59Z');
  }
  fetchDailyDelivery(siteId: string, fromDate: any, toDate: any): Observable<any[]> {
    return this.http.get<any>(this.configService.SERVER_API_URL + '/dashboard/widget/daily-received?siteId='+siteId
    +'&fromDate=' + fromDate + 'T00:00:00Z' +  '&toDate=' + toDate+ 'T23:59:59Z');
  }
  fetchTotalConsumption(siteId: string,
    stations:Array<{id:string, name:string, number:string}>,
    equipmentTypes:string[], materials: string[], fromDate: any, toDate: any): Observable<any[]> {
    const equipmentTypeFilter = equipmentTypes!=undefined && equipmentTypes.indexOf('All')==-1?equipmentTypes.join(','):'';
    const materialsFilter = materials!=undefined && materials.indexOf('All')==-1?materials.join(','):'';
    const selectedStations = stations.map(item=>item.number).join(',');
    return this.http.get<any>(this.configService.SERVER_API_URL + '/dashboard/widget/total-consumption?siteId='+siteId
    +'&stations='+selectedStations
    +'&equipmentTypes='+equipmentTypeFilter
    +'&materials='+materialsFilter
    +'&fromDate=' + fromDate + 'T00:00:00Z' +  '&toDate=' + toDate+ 'T23:59:59Z');
  }

  fetchDailyConsumption(siteId: string,
    stations:Array<{id:string, name:string, number:string}>,
    equipmentTypes:string[], materials: string[], fromDate: any, toDate: any): Observable<any[]> {
    const equipmentTypeFilter = equipmentTypes!=undefined && equipmentTypes.indexOf('All')==-1?equipmentTypes.join(','):'';
    const materialsFilter = materials!=undefined && materials.indexOf('All')==-1?materials.join(','):'';
    const selectedStations = stations.map(item=>item.number).join(',');
    return this.http.get<any>(this.configService.SERVER_API_URL + '/dashboard/widget/daily-consumption?siteId='+siteId
    +'&stations='+selectedStations
    +'&equipmentTypes='+equipmentTypeFilter
    +'&materials='+materialsFilter
    +'&fromDate=' + fromDate + 'T00:00:00Z' +  '&toDate=' + toDate+ 'T23:59:59Z');
  }

  fetchTopAssetConsumption(siteId: string,
    stations:Array<{id:string, name:string, number:string}>,
    equipmentTypes:string[],
    materials: string[],
    fromDate: any, toDate: any, size:number=10): Observable<any[]> {
    const selectedStations = stations.map(item=>item.number).join(',');
    const equipmentTypeFilter = equipmentTypes!=undefined && equipmentTypes.indexOf('All')==-1?equipmentTypes.join(','):'';
    const materialsFilter = materials!=undefined && materials.indexOf('All')==-1?materials.join(','):'';
    return this.http.get<any>(this.configService.SERVER_API_URL + '/dashboard/widget/top-asset-consumption?siteId='+siteId
    +'&stations='+selectedStations
    +'&equipmentTypes='+equipmentTypeFilter
    +'&materials='+materialsFilter
    +'&fromDate=' + fromDate + 'T00:00:00Z' +  '&toDate=' + toDate+ 'T23:59:59Z&size='+size);
  }

  fetchMonthlyTopAssetConsumption(siteId: string,
    stations:Array<{id:string, name:string, number:string}>,
    equipmentTypes:string[],
    materials: string[],
    fromDate: any, toDate: any, size:number=10): Observable<any[]> {
    const selectedStations = stations.map(item=>item.number).join(',');
    const equipmentTypeFilter = equipmentTypes!=undefined && equipmentTypes.indexOf('All')==-1?equipmentTypes.join(','):'';
    const materialsFilter = materials!=undefined && materials.indexOf('All')==-1?materials.join(','):'';
    return this.http.get<any>(this.configService.SERVER_API_URL + '/dashboard/widget/month-top-asset-consumption?siteId='+siteId
    +'&stations='+selectedStations
    +'&equipmentTypes='+equipmentTypeFilter
    +'&materials='+materialsFilter
    +'&fromDate=' + fromDate + 'T00:00:00Z' +  '&toDate=' + toDate+ 'T23:59:59Z&size='+size);
  }

  fetchProximityCardConsumption(siteId: string,
    stations:Array<{id:string, name:string, number:string}>,
    equipmentTypes:string[],
    materials: string[],
    fromDate: any, toDate: any, size:number=10): Observable<any[]> {
    const selectedStations = stations.map(item=>item.number).join(',');
    const equipmentTypeFilter = equipmentTypes!=undefined && equipmentTypes.indexOf('All')==-1?equipmentTypes.join(','):'';
    const materialsFilter = materials!=undefined && materials.indexOf('All')==-1?materials.join(','):'';
    return this.http.get<any>(this.configService.SERVER_API_URL + '/dashboard/widget/proximity-stats-by-qty-range?siteId='+siteId
    +'&stations='+selectedStations
    +'&equipmentTypes='+equipmentTypeFilter
    +'&materials='+materialsFilter
    +'&fromDate=' + fromDate + 'T00:00:00Z' +  '&toDate=' + toDate+ 'T23:59:59Z&size='+size);
  }

  fetchEquipmentTypeConsumption(siteId: string,
    stations:Array<{id:string, name:string, number:string}>,
    equipmentTypes:string[], materials: string[], fromDate: any, toDate: any): Observable<any[]> {
    const equipmentTypeFilter = equipmentTypes!=undefined && equipmentTypes.indexOf('All')==-1?equipmentTypes.join(','):'';
    const materialsFilter = materials!=undefined && materials.indexOf('All')==-1?materials.join(','):'';
    const selectedStations = stations.map(item=>item.number).join(',');
    return this.http.get<any>(this.configService.SERVER_API_URL + '/dashboard/widget/equipment-type-consumption?siteId='+siteId
    +'&stations='+selectedStations
    +'&equipmentTypes='+equipmentTypeFilter
    +'&materials='+materialsFilter
    +'&fromDate=' + fromDate + 'T00:00:00Z' +  '&toDate=' + toDate+ 'T23:59:59Z');
  }
  fetchMaterialTypeConsumption(siteId: string,
    stations:Array<{id:string, name:string, number:string}>,
    equipmentTypes:string[], materials: string[], fromDate: any, toDate: any): Observable<any[]> {
    const equipmentTypeFilter = equipmentTypes!=undefined && equipmentTypes.indexOf('All')==-1?equipmentTypes.join(','):'';
    const materialsFilter = materials!=undefined && materials.indexOf('All')==-1?materials.join(','):'';
    const selectedStations = stations.map(item=>item.number).join(',');
    return this.http.get<any>(this.configService.SERVER_API_URL + '/dashboard/widget/material-type-consumption?siteId='+siteId
    +'&stations='+selectedStations
    +'&equipmentTypes='+equipmentTypeFilter
    +'&materials='+materialsFilter
    +'&fromDate=' + fromDate + 'T00:00:00Z' +  '&toDate=' + toDate+ 'T23:59:59Z');
  }

  fetchCardTypeConsumption(siteId: string,
    stations:Array<{id:string, name:string, number:string}>,
    equipmentTypes:string[], materials: string[], fromDate: any, toDate: any): Observable<any[]> {
    const equipmentTypeFilter = equipmentTypes!=undefined && equipmentTypes.indexOf('All')==-1?equipmentTypes.join(','):'';
    const materialsFilter = materials!=undefined && materials.indexOf('All')==-1?materials.join(','):'';
    const selectedStations = stations.map(item=>item.number).join(',');
    return this.http.get<any>(this.configService.SERVER_API_URL + '/dashboard/widget/card-type-consumption?siteId='+siteId
    +'&stations='+selectedStations
    +'&equipmentTypes='+equipmentTypeFilter
    +'&materials='+materialsFilter
    +'&fromDate=' + fromDate + 'T00:00:00Z' +  '&toDate=' + toDate+ 'T23:59:59Z');
  }

  fetchEquipmentRefuelFrequency(siteId:string, equipmentType: string, fromDate: any, toDate: any): Observable<any[]> {
    return this.http.get<any>(this.configService.SERVER_API_URL + '/dashboard/widget/equipment-refuel-frequency?siteId='+siteId
    +'&equipmentType='+equipmentType+'&fromDate=' + fromDate + 'T00:00:00Z' +  '&toDate=' + toDate+ 'T23:59:59Z');
  }

  fetchDieselConsumptionTerminalWise(siteId: string, fromDate: any, toDate: any): Observable<AggregateValue[]> {
    if (siteId == undefined || siteId == null) {
      return this.http.get<any>(this.configService.SERVER_API_URL + '/dashboard/widget/diesel-consumption-terminal-wise?siteId='
      +'&fromDate=' + fromDate + 'T00:00:00Z' + '&toDate=' + toDate+ 'T23:59:59Z');
    } else {
      return this.http.get<any>(this.configService.SERVER_API_URL + '/dashboard/widget/diesel-consumption-terminal-wise?siteId='+siteId
      +'&fromDate=' + fromDate + 'T00:00:00Z' +  '&toDate=' + toDate+ 'T23:59:59Z');
    }
  }

  fetchDieselConsumptionBowserWise(siteId: string, equipmentTypes:string[], materials: string[],fromDate: any, toDate: any): Observable<AggregateValue[]> {
    if (siteId == undefined || siteId == null) {
      siteId = ""
    }
    const equipmentTypeFilter = equipmentTypes!=undefined && equipmentTypes.indexOf('All')==-1? equipmentTypes.join(',') :'';
    const materialsFilter = materials!=undefined && materials.indexOf('All')==-1?materials.join(','):'';

    return this.http.get<any>(this.configService.SERVER_API_URL + '/dashboard/widget/diesel-consumption-bowser-wise?siteId='+siteId
    +'&equipmentTypes='+equipmentTypeFilter
    +'&materials='+materialsFilter
    +'&fromDate=' + fromDate+ 'T00:00:00Z'  + '&toDate=' + toDate+ 'T23:59:59Z')

  }

  fetchDieselConsumptionSiteMonthWise(siteId: string, equipmentTypes:string[], materials: string[], toDate: string): Observable<AggregateValue[]> {
    const equipmentTypeFilter = equipmentTypes!=undefined && equipmentTypes.indexOf('All')==-1?equipmentTypes.join(','):'';
    const materialsFilter = materials!=undefined && materials.indexOf('All')==-1?materials.join(','):'';
    let yearMoth = toDate.substring(0,7);
      return this.http.get<any>(this.configService.SERVER_API_URL + '/dashboard/widget/diesel-consumption-site-month-wise?siteId='
      + siteId
      +'&equipmentTypes='+equipmentTypeFilter
      +'&materials='+materialsFilter
      +'&toYearMonth=' + yearMoth );

  }

  fetchStationToVehicleDayWiseDetails(siteId: string, fromDate: any, toDate: any){
    if (siteId == undefined || siteId == null) {
      return this.http.get<any>(this.configService.SERVER_API_URL + '/dashboard/widget/ftm-station-to-vehicle-day-wise?siteId='
      +'&fromDate=' + fromDate+ 'T00:00:00Z'  + '&toDate=' + toDate+ 'T23:59:59Z')
    } else {
      return this.http.get<any>(this.configService.SERVER_API_URL + '/dashboard/widget/ftm-station-to-vehicle-day-wise?siteId='+siteId
      +'&fromDate=' + fromDate+ 'T00:00:00Z' + '&toDate=' + toDate+ 'T23:59:59Z')
    }
  }

  fetchFTMStationToBowserDetails(siteId: string, fromDate: any, toDate: any){
    if (siteId == undefined || siteId == null) {
      return this.http.get<any>(this.configService.SERVER_API_URL + '/dashboard/widget/ftm-station-to-bowser-month-wise?siteId='
      +'&fromDate=' + fromDate+ 'T00:00:00Z' + '&toDate=' + toDate+ 'T23:59:59Z')
    } else {
      return this.http.get<any>(this.configService.SERVER_API_URL + '/dashboard/widget/ftm-station-to-bowser-month-wise?siteId='+siteId
      +'&fromDate=' + fromDate+ 'T00:00:00Z' + '&toDate=' + toDate+ 'T23:59:59Z')
    }
  }

  fetchFTMBowserToVehicleDetails(siteId: string, fromDate: any, toDate: any){
    if (siteId == undefined || siteId == null) {
      return this.http.get<any>(this.configService.SERVER_API_URL + '/dashboard/widget/ftm-bowser-to-vehicle-month-wise?siteId='
      +'&fromDate=' + fromDate+ 'T00:00:00Z'+ '&toDate=' + toDate+ 'T23:59:59Z')
    } else {
      return this.http.get<any>(this.configService.SERVER_API_URL + '/dashboard/widget/ftm-bowser-to-vehicle-month-wise?siteId='+siteId
      +'&fromDate=' + fromDate + 'T00:00:00Z'+ '&toDate=' + toDate+ 'T23:59:59Z')
    }
  }

  toSeriesDataForCardsBySiteAndMonth(data: AggregateValue[]): KendoMultiSeriesData {
    let categories: string[] = (uniqBy(data, 'value1').map(ele => ele.value1.toString()));
    let seriesMap = reduce(data, function (hash: any, item: AggregateValue) {
      var key = item['label'];
      if (hash[key] == undefined) {
        hash[key] = {};
      }
      let ym = item['value1'];
      hash[key][ym] = item['value2'];
      return hash;
    }, {});
    let kSeriesData: KendoSeriesData[] = [];
    keys(seriesMap).forEach(s => {
      let data: any[] = [];
      categories.forEach(c => {
        data.push(seriesMap[s][c] != undefined ? seriesMap[s][c] : 0);
      });
      kSeriesData.push({
        name: s,
        data: data
      })
    });
    let result: KendoMultiSeriesData = {
      categories: categories,
      seriesData: kSeriesData
    }
    return result;
  }

  getSummaryData(siteId: string, fromDate: any, toDate: any) {
    if (siteId == undefined || siteId == null) {
      return this.http.get<any>(this.configService.SERVER_API_URL + '/dashboard/widget/summary-widget?siteId='
      +'&fromDate=' + fromDate + 'T00:00:00Z'+ '&toDate=' + toDate+ 'T23:59:59Z')
    } else {
      return this.http.get<any>(this.configService.SERVER_API_URL + '/dashboard/widget/summary-widget?siteId='+siteId
      +'&fromDate=' + fromDate  + 'T00:00:00Z' + '&toDate=' + toDate+ 'T23:59:59Z')
    }
  }

  transformData(data: any[]){
    let labels: any[] = [];
    let values: any[] = [];
    let values2: any[] = [];
    let result :any[] = [];

    data.forEach(item => {
      labels.push(item.label);
      values.push(item.value1);
      values2.push(item.value2);
    });
    result.push({
      categories : labels,
      series : values,
      seriesValue : values2
    });
    return result;
  }

  getCapacityExceptionDetails(siteId: string, fromDate: any, toDate: any, query: string, size: any, page: any,
    sort: Sort, filters: Array<SearchQueryParam>) {
    let apiParams: HttpParams = new HttpParams();
    apiParams = apiParams.set("size", size);
    apiParams = apiParams.set("page", page);
    if (sort != undefined) {
      apiParams = apiParams.set("sort", sort.field + ',' + sort.dir);
    }
    filters.forEach(f => {
      apiParams = apiParams.set(f.queryKey, f.queryValue);
    })

    if (siteId == undefined || siteId == null) {
      return this.http.get<any>
        (this.configService.SERVER_API_URL + '/dashboard/exceptions/capacity-exception-list?siteId=' +
          '&fromDate=' + fromDate + 'T00:00:00Z' + '&toDate=' + toDate + 'T23:59:59Z'
          + '&query=' + query, { params: apiParams })
        .pipe(
          catchError(this.handleError)
        )
    } else {
      return this.http.get<any>
        (this.configService.SERVER_API_URL + '/dashboard/exceptions/capacity-exception-list?siteId=' + siteId +
          '&fromDate=' + fromDate + 'T00:00:00Z' + '&toDate=' + toDate + 'T23:59:59Z'
          + '&query=' + query, { params: apiParams })
        .pipe(
          catchError(this.handleError)
        )
    }
  }

  getVehicleMonthAggregate(siteId:string, fromDate:any, toDate:any, query:string, ){
    let apiParams: HttpParams = new HttpParams();
    let fromYearMoth = fromDate.substring(0,7);
    let toYearMoth = toDate.substring(0,7);

    return this.http.get<any>
        (this.configService.SERVER_API_URL + '/dashboard/vehicle-month-wise?siteId='
        + (siteId==undefined?+ siteId:'') +
          '&fromDate=' + fromYearMoth + '&toDate=' + toYearMoth
          + '&query=' + query, { params: apiParams })
        .pipe(
          catchError(this.handleError)
        )

  }

  getSiteRFIDInevntory(siteId:string){
    let apiParams: HttpParams = new HttpParams();

    return this.http.get<any>
        (this.configService.SERVER_API_URL + '/dashboard/widget/site-cards?siteId='
        + (siteId==undefined?+ siteId:''), { params: apiParams })
        .pipe(
          catchError(this.handleError)
        )
  }
  getSiteTerminals(siteId:string){
    let apiParams: HttpParams = new HttpParams();

    return this.http.get<any>
        (this.configService.SERVER_API_URL + '/dashboard/widget/site-terminals?siteId='
        + (siteId==undefined?+ siteId:''), { params: apiParams })
        .pipe(
          catchError(this.handleError)
        )
  }
  getAverageConsumptionExceptionDetails(siteId: string, fromDate: any, toDate: any, query: string, size: any, page: any,
    sort: Sort, filters: Array<SearchQueryParam>) {
    let apiParams: HttpParams = new HttpParams();
    apiParams = apiParams.set("size", size);
    apiParams = apiParams.set("page", page);
    if (sort != undefined) {
      apiParams = apiParams.set("sort", sort.field + ',' + sort.dir);
    }
    filters.forEach(f => {
      apiParams = apiParams.set(f.queryKey, f.queryValue);
    })
    if (siteId == undefined || siteId == null) {
      return this.http.get<any>
        (this.configService.SERVER_API_URL + '/dashboard/exceptions/average-consumption-exception-list?siteId='+
          '&fromDate=' + fromDate + 'T00:00:00Z' + '&toDate=' + toDate +'T23:59:59Z'
          + '&query=' + query, { params: apiParams })
        .pipe(
          catchError(this.handleError)
        )
    } else {
      return this.http.get<any>
        (this.configService.SERVER_API_URL + '/dashboard/exceptions/average-consumption-exception-list?siteId=' + siteId +
          '&fromDate=' + fromDate + 'T00:00:00Z' + '&toDate=' + toDate +'T23:59:59Z'
          + '&query=' + query, { params: apiParams })
        .pipe(
          catchError(this.handleError)
        )
    }
  }

  getNotificationDetails(size: any, page: any) {
    let apiParams: HttpParams = new HttpParams();
    return this.http.get<any>
      (this.configService.SERVER_API_URL + '/notifications?size='+ size + '&page=' + page)
      .pipe(
        catchError(this.handleError)
      )
  }

  getDashboardData(siteId: string, fromDate: any, toDate: any): Observable<AggregateValue[]> {
    if (siteId == undefined || siteId == null) {
      return this.http.get<any>(this.configService.SERVER_API_URL + '/dashboard/widget/all?siteId='
      +'&fromDate=' + fromDate + 'T00:00:00Z' + '&toDate=' + toDate+ 'T23:59:59Z');
    } else {
      return this.http.get<any>(this.configService.SERVER_API_URL + '/dashboard/widget/all?siteId='+siteId
      +'&fromDate=' + fromDate + 'T00:00:00Z' +  '&toDate=' + toDate+ 'T23:59:59Z');
    }
  }
}

export interface AggregateValue {
  label: string,
  label2: string,
  value1: number,
  value2: number
}

export interface KendoSeriesData {
  name: string;
  data: number[];
}
export interface KendoMultiSeriesData {
  categories: string[];
  seriesData: KendoSeriesData[];
}
