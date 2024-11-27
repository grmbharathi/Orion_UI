import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AppConfigService {
  public SERVER_API_URL = '/orion/api';
  public CONTEXT= "/orion";
  public sizeForExport = 1000000;

  public authCodeFlowConfig = {
    issuer: 'http://localhost:8080/realms/hectronic',
    redirectUri: window.location.origin + this.CONTEXT,
    clientId: 'orion',
    responseType: 'code',
    showDebugInformation: true,
    requireHttps: false,
    sessionChecksEnabled: false,
  }

  constructor() { }
}
