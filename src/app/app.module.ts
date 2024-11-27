import { CommonModule } from '@angular/common';
import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { BrowserModule, } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { UICommonModule } from './uicommon/uicommon.module';
import { HttpClientModule } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DrawerMenuComponent } from './drawer-menu/drawer-menu.component';

import { AvatarModule, DrawerModule, LayoutModule } from '@progress/kendo-angular-layout';
import { ButtonsModule } from '@progress/kendo-angular-buttons';
import { NavigationModule } from '@progress/kendo-angular-navigation';
import { IconsModule } from '@progress/kendo-angular-icons';
import { OAuthModule } from 'angular-oauth2-oidc';
import { NotificationModule } from '@progress/kendo-angular-notification';
import { DropDownsModule } from '@progress/kendo-angular-dropdowns';
import { InputsModule } from '@progress/kendo-angular-inputs';
import { DateInputsModule, DatePickerModule } from '@progress/kendo-angular-dateinputs';
import 'hammerjs';
import { NotificationComponent } from './notification/notification.component';
import { PagerModule } from '@progress/kendo-angular-pager';
import { AppConfigServiceProvider } from './app-config.service.provider';
import { IndicatorsModule } from '@progress/kendo-angular-indicators';
import { ExcelExportModule } from '@progress/kendo-angular-excel-export';

@NgModule({
  declarations: [
    AppComponent,
    DrawerMenuComponent,
    NotificationComponent
  ],
  imports: [
    BrowserModule,
    CommonModule,
    UICommonModule,
    BrowserAnimationsModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    AppRoutingModule,
    AvatarModule,
    DrawerModule,
    ButtonsModule,
    NavigationModule,
    IconsModule,
    HttpClientModule,
    OAuthModule.forRoot({
      resourceServer: {
        sendAccessToken: true
      }
    }),
    NotificationModule,
    DropDownsModule,
    InputsModule,
    DateInputsModule,
    DatePickerModule,
    LayoutModule,
    PagerModule,
    IndicatorsModule,
    ExcelExportModule
  ],
  providers: [
    AppConfigServiceProvider
  ],
  bootstrap: [AppComponent],
  schemas:[NO_ERRORS_SCHEMA]
})
export class AppModule { }
