import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { AppConfigService } from '../app-config.service';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  public resourceUrl = this.configService.SERVER_API_URL + '/admin/users';

  constructor(private http: HttpClient,
    private configService:AppConfigService
    ) { }
  public fetchMyProfile(): Observable<User> {
    return this.http.get<User>(this.resourceUrl + "/me/")
  }
}

export interface User {
  firstName: string,
  lastName: string,
  userName: string,
  address: Address,
  menu: MenuItem[]
}
export interface Address {
  addressLine: string,
  addressLine1: string,
  street: string,
  city: string,
  state: string,
  country: Country
}
export interface Country {
  id: string,
  name: string
}

export interface MenuItem {
      title: string, 
      icon:string, 
      link:string,
      selected?: boolean,
      expanded?: boolean,
      parent?: boolean,
      level?:number,
      children: MenuItem[]
}