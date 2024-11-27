import { Injectable, ViewContainerRef } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders, HttpParams } from '@angular/common/http';
import { throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { SearchQueryParam, Sort } from '../core/api.types';
import { NotificationService } from '@progress/kendo-angular-notification';
import { AppConfigService } from '../app-config.service';

@Injectable({
  providedIn: 'root'
})
export class RfidService {

  constructor(
    private http: HttpClient,
    private configService:AppConfigService,
    private notificationService: NotificationService
  ) { }
  
  public sizeForExcelExport = this.configService.sizeForExport;

  private handleError(err: HttpErrorResponse) {
    // let errorMessage = '';
    // if (err.error instanceof ErrorEvent) {
    //   errorMessage = `An error occurred: ${err.error.message}`;
    // } else {
    //   errorMessage = `Server returned code: ${err.status}, error message is: ${err.message}`;
    // }
    // console.error(err.status);
    return throwError(err);
  }

  getRFID(query:string,size: any, page: any, sort: Sort, filters:  Array<SearchQueryParam>) {
    let apiParams:HttpParams = new HttpParams();
    apiParams = apiParams.set("size", size);
    apiParams = apiParams.set("page", page);
    if(sort!=undefined){
      apiParams = apiParams.set("sort", sort.field + ',' + sort.dir);
    }
    filters.forEach(f=>{
      apiParams = apiParams.set(f.queryKey, f.queryValue);
    })
    return this.http.get<any>
      (this.configService.SERVER_API_URL + '/rfidrequests?query='+query,{params:apiParams})
      // .pipe(
      //   catchError(this.handleError)
      // )
  }

  getAllRFIDList(query:string,size: any, page: any, sort: Sort, filters: Array<SearchQueryParam>) {
    let apiParams:HttpParams = new HttpParams();
    apiParams = apiParams.set("size", size);
    apiParams = apiParams.set("page", page);
    if(sort!=undefined){
      apiParams = apiParams.set("sort", sort.field + ',' + sort.dir);
    }
    filters.forEach(f=>{
      apiParams = apiParams.set(f.queryKey, f.queryValue);
    })
    return this.http.get<any>
      (this.configService.SERVER_API_URL + '/rfidrequests?query='+query,{params:apiParams})
      .pipe(
        catchError(this.handleError)
      )
  }

  getApprovalRFIDList(query:string,size: any, page: any, sort: Sort, filters: Array<SearchQueryParam>) {
    let apiParams:HttpParams = new HttpParams();
    apiParams = apiParams.set("size", size);
    apiParams = apiParams.set("page", page);
    if(sort!=undefined){
      apiParams = apiParams.set("sort", sort.field + ',' + sort.dir);
    }
    filters.forEach(f=>{
      apiParams = apiParams.set(f.queryKey, f.queryValue);
    })
    return this.http.get<any>
      (this.configService.SERVER_API_URL + '/rfidrequests?query='+query+'&status.in=PENDING',{params:apiParams})
      .pipe(
        catchError(this.handleError)
      )
  }

  getAuthorisationRFIDList(query:string,size: any, page: any, sort: Sort, filters: Array<SearchQueryParam>) {
    let apiParams:HttpParams = new HttpParams();
    apiParams = apiParams.set("size", size);
    apiParams = apiParams.set("page", page);
    if(sort!=undefined){
      apiParams = apiParams.set("sort", sort.field + ',' + sort.dir);
    }
    filters.forEach(f=>{
      apiParams = apiParams.set(f.queryKey, f.queryValue);
    })
    return this.http.get<any>
      (this.configService.SERVER_API_URL + '/rfidrequests?query='+query+'&status.in=APPROVED',{params:apiParams})
      .pipe(
        catchError(this.handleError)
      )
  }

  getApprovedRFIDList(query:string,size: any, page: any, sort: Sort, filters: Array<SearchQueryParam>) {
    let apiParams:HttpParams = new HttpParams();
    apiParams = apiParams.set("size", size);
    apiParams = apiParams.set("page", page);
    if(sort!=undefined){
      apiParams = apiParams.set("sort", sort.field + ',' + sort.dir);
    }
    filters.forEach(f=>{
      apiParams = apiParams.set(f.queryKey, f.queryValue);
    })
    return this.http.get<any>
      (this.configService.SERVER_API_URL + '/rfidrequests?query='+query+'&status.eq=APPROVED',{params:apiParams})
      .pipe(
        catchError(this.handleError)
      )
  }

  getRejectedRFIDList(query:string,size: any, page: any, sort: Sort, filters: Array<SearchQueryParam>) {
    let apiParams:HttpParams = new HttpParams();
    apiParams = apiParams.set("size", size);
    apiParams = apiParams.set("page", page);
    if(sort!=undefined){
      apiParams = apiParams.set("sort", sort.field + ',' + sort.dir);
    }
    filters.forEach(f=>{
      apiParams = apiParams.set(f.queryKey, f.queryValue);
    })
    return this.http.get<any>
      (this.configService.SERVER_API_URL + '/rfidrequests?query='+query+'&status.eq=REJECTED',{params:apiParams})
      .pipe(
        catchError(this.handleError)
      )
  }

  addRFID(rfidData: any) {
    const headers = new HttpHeaders()
      .set('content-type', 'application/json')
      .set('Access-Control-Allow-Origin', '*');
    return this.http.post(this.configService.SERVER_API_URL + '/rfidrequests', rfidData, { headers: headers }).pipe(
      catchError(this.handleError)
    );
  }

  getSitesData(query:string,size: string, page: string, sort: Sort, filters:  Array<SearchQueryParam>){
    let apiParams:HttpParams = new HttpParams();
    apiParams = apiParams.set("size", size);
    apiParams = apiParams.set("page", page);
    if(sort!=undefined){
      apiParams = apiParams.set("sort", sort.field + ',' + sort.dir);
    }
    filters.forEach(f=>{
      apiParams = apiParams.set(f.queryKey, f.queryValue);
    })
    return this.http.get<any>
      (this.configService.SERVER_API_URL + '/sites?query='+query,{params:apiParams})
  }

  getLoggedInUserSitesDataForSiteSelection(query:string,size: string, page: string, sort: Sort,ids:any, filters:  Array<SearchQueryParam>){
    let apiParams:HttpParams = new HttpParams();
    apiParams = apiParams.set("size", size);
    apiParams = apiParams.set("page", page);
    if(sort!=undefined){
      apiParams = apiParams.set("sort", sort.field + ',' + sort.dir);
    }
    filters.forEach(f=>{
      apiParams = apiParams.set(f.queryKey, f.queryValue);
    })
    return this.http.get<any>
      (this.configService.SERVER_API_URL + '/sites?query='+query+'&id.in='+ids,{params:apiParams})
  }

  getAssetData(id:any, query:string, size: string, page: string, sort: Sort, filters:  Array<SearchQueryParam>) {
    let apiParams:HttpParams = new HttpParams();
    apiParams = apiParams.set("size", size);
    apiParams = apiParams.set("page", page);
    if(sort!=undefined){
      apiParams = apiParams.set("sort", sort.field + ',' + sort.dir);
    }
    filters.forEach(f=>{
      apiParams = apiParams.set(f.queryKey, f.queryValue);
    })
    return this.http.get<any>
      (this.configService.SERVER_API_URL + '/vehicles?query=' + query + '&site.id.eq=' + id,{params:apiParams})
  }
  
  searchSite(value: string) {
    return this.http.get<any>(this.configService.SERVER_API_URL + '/sites?name.eq=' + value+'?query=&size=5000000&page=0').pipe(
      catchError(this.handleError)
    )
  }
  searchAsset(value: string) {
    return this.http.get<any>(this.configService.SERVER_API_URL + '/vehicles?query=' + value+'?query=&size=5000000&page=0').pipe(
      catchError(this.handleError)
    )
  }

  getCardSystems(){
    return this.http.get<any>(this.configService.SERVER_API_URL + '/cardSystems?query=&size=5000000&page=0').pipe(
      catchError(this.handleError)
    )
  }
 
  searchCardLayout(value: string) {
    return this.http.get<any>(this.configService.SERVER_API_URL + '/cardLayouts?query=' + value+'&size=5000000&page=0').pipe(
      catchError(this.handleError)
    )
  }
 
  getCardLayoutData() {
    return this.http.get<any>(this.configService.SERVER_API_URL + '/cardLayouts?query=&size=5000000&page=0').pipe(
      catchError(this.handleError)
    )
  }
 
  fetchRFID(id: string) {
    return this.http.get<any>(this.configService.SERVER_API_URL + '/rfidrequests/' + id).pipe(
      catchError(this.handleError)
    )
  }

  editRFID(rfidData: any, rfid_id: string) {
    const headers = new HttpHeaders()
      .set('content-type', 'application/json')
      .set('Access-Control-Allow-Origin', '*');
    return this.http.patch(this.configService.SERVER_API_URL + '/rfidrequests/' + rfid_id, rfidData, { headers: headers }).pipe(
      catchError(this.handleError)
    );
  }

  getRFIDRequestDetailsById(id:any){
    return this.http.get<any>(this.configService.SERVER_API_URL + '/rfidrequests/'+id).pipe(
      catchError(this.handleError)
    )
  }

  rfidActionsForApproval(rfidData: any,id:any){
    const headers = new HttpHeaders()
      .set('content-type', 'application/json')
      .set('Access-Control-Allow-Origin', '*');
    return this.http.post(this.configService.SERVER_API_URL + '/rfidrequests/'+ id +'/for-approval', rfidData, { headers: headers }).pipe(
      catchError(this.handleError)
    );
  }

  rfidActionsApproved(rfidData: any,id:any){
    const headers = new HttpHeaders()
      .set('content-type', 'application/json')
      .set('Access-Control-Allow-Origin', '*');
    return this.http.post(this.configService.SERVER_API_URL + '/rfidrequests/'+ id +'/approve', rfidData, { headers: headers }).pipe(
      catchError(this.handleError)
    );
  }

  rfidActionsAuthorised(rfidData: any,id:any){
    const headers = new HttpHeaders()
      .set('content-type', 'application/json')
      .set('Access-Control-Allow-Origin', '*');
    return this.http.post(this.configService.SERVER_API_URL + '/rfidrequests/'+ id +'/authorise', rfidData, { headers: headers }).pipe(
      catchError(this.handleError)
    );
  }

  rfidActionsRejected(rfidData: any,id:any){
    const headers = new HttpHeaders()
      .set('content-type', 'application/json')
      .set('Access-Control-Allow-Origin', '*');
    return this.http.post(this.configService.SERVER_API_URL + '/rfidrequests/'+ id +'/reject', rfidData, { headers: headers }).pipe(
      catchError(this.handleError)
    );
  }

  formErrorNotification(appendTo: ViewContainerRef | undefined) {
    this.notificationService.show({
      content: 'Form is invalid',
      appendTo: appendTo,
      hideAfter: 600,
      position: { horizontal: 'center', vertical: 'top' },
      animation: { type: 'fade', duration: 400 },
      type: { style: 'error', icon: true }
    });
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

  getRFIDActionHistoryList(id:any,size: string, page: string, sort: Sort) {
    let apiParams:HttpParams = new HttpParams();
    apiParams = apiParams.set("size", size);
    apiParams = apiParams.set("page", page);
    if(sort!=undefined){
      apiParams = apiParams.set("sort", sort.field + ',' + sort.dir);
    }
    return this.http.get<any>
      (this.configService.SERVER_API_URL + '/rfidrequests/'+ id +'/actionsHistory',{params:apiParams})
      .pipe(
        catchError(this.handleError)
      )
  }
  
  getRFIDData(id:any, query:string,size: string, page: string, sort: Sort, filters:  Array<SearchQueryParam>){
    let apiParams:HttpParams = new HttpParams();
    apiParams = apiParams.set("size", size);
    apiParams = apiParams.set("page", page);
    //apiParams = apiParams.set("site.id", id);
    if(sort!=undefined){
      apiParams = apiParams.set("sort", sort.field + ',' + sort.dir);
    }
    filters.forEach(f=>{
      apiParams = apiParams.set(f.queryKey, f.queryValue);
    })
    return this.http.get<any>
      (this.configService.SERVER_API_URL + '/rfidrequests' 
       +'?query='+query + '&site.id.eq=' + id,{params:apiParams}
      )
  }

  getTerminalsData(query:string,size: string, page: string, sort: Sort, filters:  Array<SearchQueryParam>){
    let apiParams:HttpParams = new HttpParams();
    apiParams = apiParams.set("size", size);
    apiParams = apiParams.set("page", page);
    if(sort!=undefined){
      apiParams = apiParams.set("sort", sort.field + ',' + sort.dir);
    }
    filters.forEach(f=>{
      apiParams = apiParams.set(f.queryKey, f.queryValue);
    })
    return this.http.get<any>
      (this.configService.SERVER_API_URL + '/terminals?query='+query,{params:apiParams})
  }

  getLoggedInUserSitesData() {
    return this.http.get<any>(this.configService.SERVER_API_URL + '/users/loggedInUserSites')
  }

}
