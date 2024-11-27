import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardComponent } from './dashboard/dashboard.component';
import { DashboardV2RoutingModule } from './dashboard-v2-routing.module';
import { AvatarModule, CardModule, ExpansionPanelModule, LayoutModule, PanelBarModule, TabStripModule, TileLayoutModule } from '@progress/kendo-angular-layout';
import { FormFieldModule, InputsModule, TextBoxModule } from '@progress/kendo-angular-inputs';
import { DropDownsModule, MultiSelectModule } from '@progress/kendo-angular-dropdowns';
import { LabelModule } from '@progress/kendo-angular-label';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DateInputModule, DatePickerModule, DateRangeModule } from '@progress/kendo-angular-dateinputs';
import { ButtonModule, ButtonsModule } from '@progress/kendo-angular-buttons';
import { SitesWidgetComponent } from './sites-widget/sites-widget.component';
import { ChartsModule, StockChartModule } from '@progress/kendo-angular-charts';
import { HttpClientJsonpModule, HttpClientModule } from '@angular/common/http';
import { GridModule, ExcelModule } from '@progress/kendo-angular-grid';
import { IndicatorsModule } from '@progress/kendo-angular-indicators';
import { BreadCrumbModule, NavigationModule } from '@progress/kendo-angular-navigation';
import { GridsterModule } from 'angular-gridster2';
import { EquipmentTypesWidgetComponent } from './equipment-types-widget/equipment-types-widget.component';
import { DieselConsumptionBowserWidgetComponent } from './bowser-widget/diesel-consumption-bowser-widget.component';
import { SitesMonthsWidgetComponent } from './sites-months-widget/sites-months-widget.component';
import { BowserStatsWidgetComponent } from './bowser-stats-widget/bowser-stats-widget.component';
import { AssetsStatsWidgetComponent } from './assets-stats-widget/assets-stats-widget.component';
import { TopAssetsWidgetComponent } from './top-assets-widget/top-assets-widget.component';
import { YTDWidgetComponent } from './ytdwidget/ytdwidget.component';
import { MTDWidgetComponent } from './mtdwidget/mtdwidget.component';
import { RfidDashboardComponent1 } from '../dashboard/rfid-dashboard/rfid-dashboard.component';
import { ExceptionDashboardComponent1 } from '../dashboard/exception-dashboard/exception-dashboard.component';
import { AllTransactionsComponent2 } from '../dashboard/all-transactions/all-transactions.component';
import { RfidReconcilationTableWidgetComponent1 } from '../dashboard/widgets/rfid-reconcilation-table-widget/rfid-reconcilation-table-widget.component';
import { RfidReconcilationWidgetComponent1 } from '../dashboard/widgets/rfid-reconcilation-widget/rfid-reconcilation-widget.component';
import { RfidForApprovalTableWidgetComponent1 } from '../dashboard/widgets/rfid-for-approval-table-widget/rfid-for-approval-table-widget.component';
import { RfidForAuthorisationTableWidgetComponent1 } from '../dashboard/widgets/rfid-for-authorisation-table-widget/rfid-for-authorisation-table-widget.component';
import { VehicleMonthAggregateComponent1 } from '../dashboard/widgets/vehicle-month-aggregate/vehicle-month-aggregate.component';
import { CapacityExceptionWidgetComponent1 } from '../dashboard/widgets/capacity-exception-widget/capacity-exception-widget.component';
import { DailyConsumptionWidgetComponent } from './daily-consumption-widget/daily-consumption-widget.component';
import { ConsumptionStatsWidgetComponent } from './consumption-stats-widget/consumption-stats-widget.component';
import { EquipmentTypeMonthlyWidgetComponent } from './equipment-type-monthly-widget/equipment-type-monthly-widget.component';
import { AssetsPivotTableComponent } from './assets-pivot-table/assets-pivot-table.component';
import { AssetsRankWidgetComponent } from './assets-rank-widget/assets-rank-widget.component';
import { CoalVsOBWidgetComponent } from './coal-vs-obwidget/coal-vs-ob-widget.component';
import { DirectVsCardWidgetComponent } from './direct-vs-card-widget/direct-vs-card-widget.component';
import { ProximityCardByQtyRangeWidgetComponent } from './proximity-card-by-qty-range-widget/proximity-card-by-qty-range-widget.component';
import { DialogsModule } from '@progress/kendo-angular-dialog';
import { TooltipModule } from '@progress/kendo-angular-tooltip';
import { Dashboard1Component } from './dashboard1/dashboard1.component';
import { Dashboard2Component } from './dashboard2/dashboard2.component';



@NgModule({
  declarations: [
    DashboardComponent,
    SitesWidgetComponent,
    EquipmentTypesWidgetComponent,
    DieselConsumptionBowserWidgetComponent,
    SitesMonthsWidgetComponent,
    BowserStatsWidgetComponent,
    AssetsStatsWidgetComponent,
    TopAssetsWidgetComponent,
    YTDWidgetComponent,
    MTDWidgetComponent,
    //

    RfidReconcilationTableWidgetComponent1,
    RfidReconcilationWidgetComponent1,
    RfidForApprovalTableWidgetComponent1,
    RfidForAuthorisationTableWidgetComponent1,
    RfidDashboardComponent1,
    ExceptionDashboardComponent1,
    AllTransactionsComponent2,
    VehicleMonthAggregateComponent1,
    CapacityExceptionWidgetComponent1,
    DailyConsumptionWidgetComponent,
    ConsumptionStatsWidgetComponent,
    EquipmentTypeMonthlyWidgetComponent,
    AssetsPivotTableComponent,
    AssetsRankWidgetComponent,
    CoalVsOBWidgetComponent,
    DirectVsCardWidgetComponent,
    ProximityCardByQtyRangeWidgetComponent,
    Dashboard1Component,
    Dashboard2Component

  ],
  imports: [
    CommonModule,
    TabStripModule,
    FormsModule,
    FormFieldModule,
    MultiSelectModule,
    DateInputModule,
    LabelModule,
    ButtonModule,
    TileLayoutModule,
    DashboardV2RoutingModule,
    NavigationModule,
    GridModule,
    TextBoxModule,
    PanelBarModule,
    ExpansionPanelModule,
    DropDownsModule,
    DatePickerModule,
    DateRangeModule,
    ChartsModule,
    ReactiveFormsModule,
    HttpClientModule,
    InputsModule,
    ButtonsModule,
    ExcelModule,
    IndicatorsModule,
    CardModule,
    AvatarModule,
    LayoutModule,
    GridsterModule,
    HttpClientJsonpModule,
    StockChartModule,
    BreadCrumbModule,
    ChartsModule,
    DialogsModule,
    TooltipModule
  ],
  exports:[
    SitesWidgetComponent
  ],
  providers:[
  ]
})
export class DashboardV2Module { }
