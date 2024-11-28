import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { OAuthService } from 'angular-oauth2-oidc';
import { Observable } from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(private router: Router, private oauthService: OAuthService) {}

  canActivate(): Observable<boolean> | Promise<boolean> | boolean {
    return this.oauthService.loadDiscoveryDocumentAndTryLogin().then(() =>{
      if (this.oauthService.hasValidAccessToken()) {
        return true;
      } else {
        this.oauthService.initCodeFlow();
        return false;
      }
    })

  }
}