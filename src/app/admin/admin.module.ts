import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminRoutingModule } from './admin-routing.module';
import { AdminComponent } from './admin.component';
import { SiteListComponent } from './site-list/site-list.component';
import { SiteDetailsComponent } from './site-details/site-details.component';
import { UsersComponent } from './users/users.component';
import { UserDetailsComponent } from './user-details/user-details.component';
import { OrganisationComponent } from './organisation/organisation.component';
import { NavigationModule } from '@progress/kendo-angular-navigation';
import { UserProfileComponent } from './user-profile/user-profile.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { GridModule } from '@progress/kendo-angular-grid';
import { LabelModule } from '@progress/kendo-angular-label';
import { InputsModule } from '@progress/kendo-angular-inputs';
import { ButtonsModule } from '@progress/kendo-angular-buttons';
import { AvatarModule } from '@progress/kendo-angular-layout';
import { LogoutComponent } from './logout/logout.component';
import { AddUserComponent } from './add-user/add-user.component';
import { EditUserComponent } from './edit-user/edit-user.component';
import { DropDownsModule } from '@progress/kendo-angular-dropdowns';
import { EditSiteComponent } from './edit-site/edit-site.component';
import { AddSiteComponent } from './add-site/add-site.component';
import { AddVehicleComponent } from './add-vehicle/add-vehicle.component';
import { EditVehicleComponent } from './edit-vehicle/edit-vehicle.component';
import { VehicleListComponent } from './vehicle-list/vehicle-list.component';
import { VehicleDetailsComponent } from './vehicle-details/vehicle-details.component';
import { BowserListComponent } from './bowser-list/bowser-list.component';
import { AddBowserComponent } from './add-bowser/add-bowser.component';
import { SiteSelectionComponent } from './site-selection/site-selection.component';
import { DialogModule } from '@progress/kendo-angular-dialog';
import { RfidSelectionComponent } from './rfid-selection/rfid-selection.component';
import { ViewBowserComponent } from './view-bowser/view-bowser.component';
import { EditBowserComponent } from './edit-bowser/edit-bowser.component';
import { TerminalSelectionComponent } from './terminal-selection/terminal-selection.component';
import { IndicatorsModule } from '@progress/kendo-angular-indicators';

@NgModule({
  declarations: [
    AdminComponent,
    SiteListComponent,
    SiteDetailsComponent,
    UsersComponent,
    UserDetailsComponent,
    UserProfileComponent,
    OrganisationComponent,
    LogoutComponent,
    AddUserComponent,
    EditUserComponent,
    EditSiteComponent,
    AddSiteComponent,
    AddVehicleComponent,
    EditVehicleComponent,
    VehicleListComponent,
    VehicleDetailsComponent,
    SiteSelectionComponent,
    BowserListComponent,
    AddBowserComponent,
    RfidSelectionComponent,
    ViewBowserComponent,
    EditBowserComponent,
    TerminalSelectionComponent,
  ],
  imports: [
    CommonModule,
    AdminRoutingModule,
    NavigationModule,
    FormsModule,
    ReactiveFormsModule,
    GridModule,
    LabelModule,
    AvatarModule,
    InputsModule,
    ButtonsModule,
    DropDownsModule,
    DialogModule,
    IndicatorsModule
  ]
})
export class AdminModule { }
