import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { RFIDCardsRoutingModule } from './rfidcards-routing.module';
import { RFIDCardsComponent } from './rfidcards.component';
import { AddNewRfidComponent } from './add-new-rfid/add-new-rfid.component';

import { ExcelModule, GridModule, PDFModule } from '@progress/kendo-angular-grid';
import { LabelModule } from '@progress/kendo-angular-label';
import { InputsModule, TextBoxModule } from '@progress/kendo-angular-inputs';
import { ButtonsModule } from '@progress/kendo-angular-buttons';
import { DialogModule } from '@progress/kendo-angular-dialog';
import { DropDownsModule } from '@progress/kendo-angular-dropdowns';
import { TreeViewModule } from '@progress/kendo-angular-treeview';
import { NavigationModule } from '@progress/kendo-angular-navigation';
import { CoreModule } from '../core/core.module';
import { ApprovalRfidListComponent } from './approval-rfid-list/approval-rfid-list.component';
import { ApprovedRfidComponent } from './approved-rfid/approved-rfid.component';
import { RejectedRfidComponent } from './rejected-rfid/rejected-rfid.component';
import { AllRfidComponent } from './all-rfid/all-rfid.component';
import { RfidActionsComponent } from './rfid-actions/rfid-actions.component';
import { EditRfidComponent } from './edit-rfid/edit-rfid.component';
import { ViewRfidComponent } from './view-rfid/view-rfid.component';
import { AuthorisationRfidComponent } from './authorisation-rfid/authorisation-rfid.component';
import { DateInputModule, DatePickerModule } from '@progress/kendo-angular-dateinputs';
import { SiteSelectionComponent } from './site-selection/site-selection.component';
import { AssetSelectionComponent } from './asset-selection/asset-selection.component';
import { IndicatorsModule } from '@progress/kendo-angular-indicators';


@NgModule({
  declarations: [
    RFIDCardsComponent,
    AddNewRfidComponent,
    ApprovalRfidListComponent,
    ApprovedRfidComponent,
    RejectedRfidComponent,
    AllRfidComponent,
    RfidActionsComponent,
    EditRfidComponent,
    ViewRfidComponent,
    AuthorisationRfidComponent,
    SiteSelectionComponent,
    AssetSelectionComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RFIDCardsRoutingModule,
    HttpClientModule,
    GridModule,
    NavigationModule,
    LabelModule,
    InputsModule,
    TextBoxModule,
    ButtonsModule,
    DropDownsModule,
    PDFModule,
    DialogModule,
    TreeViewModule,
    CoreModule,
    InputsModule,
    DateInputModule,
    DatePickerModule,
    IndicatorsModule,
    ExcelModule,
  ]
})
export class RFIDCardsModule { }
