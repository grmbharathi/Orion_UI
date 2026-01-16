/// <reference types="@angular/localize" />

import { enableProdMode } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';
import { environment } from './environments/environment';
import {OAuthService} from "angular-oauth2-oidc";


if (environment.production) {
    enableProdMode();
}

// platformBrowserDynamic().bootstrapModule(AppModule).catch(err => console.error(err));


platformBrowserDynamic()
    .bootstrapModule(AppModule)
    .then(moduleRef => {
        const oauthService = moduleRef.injector.get(OAuthService);
        return oauthService.loadDiscoveryDocumentAndTryLogin().then(() => {
            if (!oauthService.hasValidAccessToken()) {
                oauthService.initCodeFlow(); // redirect to login
                return false;
            }
            return true;
        });
    })
    .catch(err => console.error(err));