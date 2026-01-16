import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class AppConfigService {
    public SERVER_API_URL = '/api';
    public CONTEXT= "/";
    public sizeForExport = 1000000;

    public authCodeFlowConfig = {
        // issuer: 'https://adani.develop.hectronic.cloud/auth/realms/adani-fms',
        issuer: 'http://localhost:8080/realms/adani-fms', // for local keycloak server
        redirectUri: window.location.origin + this.CONTEXT,
        clientId: 'adani-fms',
        responseType: 'code',
        showDebugInformation: true,
        requireHttps: false,
        sessionChecksEnabled: false,
    }

    constructor() { }
}