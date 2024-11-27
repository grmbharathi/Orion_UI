import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DashboardRoutingModule } from './dashboard-routing.module';
import { DashboardComponent } from './dashboard.component';
import { NavigationModule } from '@progress/kendo-angular-navigation';
import { AllTransactionsComponent2 } from './all-transactions/all-transactions.component';
import { ExcelModule, GridModule } from '@progress/kendo-angular-grid';
import { InputsModule, TextBoxModule } from '@progress/kendo-angular-inputs';
import { ExpansionPanelModule, PanelBarModule, TabStripModule } from '@progress/kendo-angular-layout';
import { DropDownsModule } from '@progress/kendo-angular-dropdowns';
import { LabelModule } from '@progress/kendo-angular-label';
import { DatePickerModule } from '@progress/kendo-angular-dateinputs';
import { ChartsModule } from '@progress/kendo-angular-charts';
import { GridsterComponent, GridsterModule } from 'angular-gridster2';
import { DieselConsumptionAnalysisSummaryWidgetComponent } from './widgets/diesel-consumption-analysis-summary-widget/diesel-consumption-analysis-summary-widget.component';
import { DieselConsumptionBowserWidgetComponent } from './widgets/diesel-consumption-bowser-widget/diesel-consumption-bowser-widget.component';
import { DieselConsumptionSiteVsDieselWidgetComponent } from './widgets/diesel-consumption-site-vs-diesel-widget/diesel-consumption-site-vs-diesel-widget.component';
import { FtmBowserToVehicleWidgetComponent } from './widgets/ftm-bowser-to-vehicle-widget/ftm-bowser-to-vehicle-widget.component';
import { FtmStationToBowserWidgetComponent } from './widgets/ftm-station-to-bowser-widget/ftm-station-to-bowser-widget.component';
import { FtmStationToVehicleWidgetComponent } from './widgets/ftm-station-to-vehicle-widget/ftm-station-to-vehicle-widget.component';
import { RfidReconcilationTableWidgetComponent1 } from './widgets/rfid-reconcilation-table-widget/rfid-reconcilation-table-widget.component';
import { RfidReconcilationWidgetComponent1 } from './widgets/rfid-reconcilation-widget/rfid-reconcilation-widget.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { ButtonsModule } from '@progress/kendo-angular-buttons';
import { RfidForApprovalTableWidgetComponent1 } from './widgets/rfid-for-approval-table-widget/rfid-for-approval-table-widget.component';
import { RfidForAuthorisationTableWidgetComponent1 } from './widgets/rfid-for-authorisation-table-widget/rfid-for-authorisation-table-widget.component';
import { RfidDashboardComponent1 } from './rfid-dashboard/rfid-dashboard.component';
import { ExceptionDashboardComponent1 } from './exception-dashboard/exception-dashboard.component';
import { CapacityExceptionWidgetComponent1 } from './widgets/capacity-exception-widget/capacity-exception-widget.component';
import { AverageConsumptionExceptionWidgetComponent } from './widgets/average-consumption-exception-widget/average-consumption-exception-widget.component';
import { DieselConsumptionTerminalVsDieselWidgetComponent } from './widgets/diesel-consumption-terminal-vs-diesel-widget/diesel-consumption-terminal-vs-diesel-widget.component';
import { IndicatorsModule } from '@progress/kendo-angular-indicators';
import { SitesSummaryWidgetComponent } from './widgets/sites-summary-widget/sites-summary-widget.component';
import { SitesMonthsWidgetComponent } from './widgets/sites-months-widget/sites-months-widget.component';
import { VehicleMonthAggregateComponent1 } from './widgets/vehicle-month-aggregate/vehicle-month-aggregate.component';
import { SiteInventoryComponent } from './widgets/site-inventory/site-inventory.component';
import { SiteTerminalsComponent } from './widgets/site-terminals/site-terminals.component';


@NgModule({
  declarations: [
    DashboardComponent,
    AllTransactionsComponent2,
    DieselConsumptionAnalysisSummaryWidgetComponent,
    DieselConsumptionBowserWidgetComponent,
    DieselConsumptionSiteVsDieselWidgetComponent,
    DieselConsumptionTerminalVsDieselWidgetComponent,
    FtmBowserToVehicleWidgetComponent,
    FtmStationToBowserWidgetComponent,
    FtmStationToVehicleWidgetComponent,
    RfidReconcilationTableWidgetComponent1,
    RfidReconcilationWidgetComponent1,
    RfidForApprovalTableWidgetComponent1,
    RfidForAuthorisationTableWidgetComponent1,
    RfidDashboardComponent1,
    ExceptionDashboardComponent1,
    CapacityExceptionWidgetComponent1,
    AverageConsumptionExceptionWidgetComponent,
    SitesSummaryWidgetComponent,
    SitesMonthsWidgetComponent,
    VehicleMonthAggregateComponent1,
    SiteInventoryComponent,
    SiteTerminalsComponent
    ],
  imports: [
    CommonModule,
    DashboardRoutingModule,
    NavigationModule,
    GridModule,
    TextBoxModule,
    PanelBarModule,
    ExpansionPanelModule,
    DropDownsModule,
    LabelModule,
    DatePickerModule,
    GridsterModule,
    ChartsModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    InputsModule,
    ButtonsModule,
    ExcelModule,
    TabStripModule,
    IndicatorsModule
  ]
})
export class DashboardModule { }
