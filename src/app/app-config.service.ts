import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AppConfigService {
  public SERVER_API_URL = '/api';
  public CONTEXT= "/";
  public sizeForExport = 1000000;

  public authCodeFlowConfig = {
    issuer: 'https://adani.develop.hectronic.cloud/auth/realms/adani-fms',
    redirectUri: window.location.origin + this.CONTEXT,
    clientId: 'adani-fms',
    responseType: 'code',
    showDebugInformation: true,
    requireHttps: false,
    sessionChecksEnabled: false,
  }

  constructor() { }
}
