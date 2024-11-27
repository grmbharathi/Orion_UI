import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddBowserComponent } from './add-bowser/add-bowser.component';
import { AddSiteComponent } from './add-site/add-site.component';
import { AddUserComponent } from './add-user/add-user.component';
import { AddVehicleComponent } from './add-vehicle/add-vehicle.component';
import { AdminComponent } from './admin.component';
import { BowserListComponent } from './bowser-list/bowser-list.component';
import { EditBowserComponent } from './edit-bowser/edit-bowser.component';
import { EditSiteComponent } from './edit-site/edit-site.component';
import { EditUserComponent } from './edit-user/edit-user.component';
import { EditVehicleComponent } from './edit-vehicle/edit-vehicle.component';
import { LogoutComponent } from './logout/logout.component';
import { OrganisationComponent } from './organisation/organisation.component';
import { SiteDetailsComponent } from './site-details/site-details.component';
import { SiteListComponent } from './site-list/site-list.component';
import { UserDetailsComponent } from './user-details/user-details.component';
import { UserProfileComponent } from './user-profile/user-profile.component';
import { UsersComponent } from './users/users.component';
import { VehicleDetailsComponent } from './vehicle-details/vehicle-details.component';
import { VehicleListComponent } from './vehicle-list/vehicle-list.component';
import { ViewBowserComponent } from './view-bowser/view-bowser.component';

const routes: Routes = [
  { path: '', component: AdminComponent },
  { path: 'sites', component: SiteListComponent },
  { path: 'users', component: UsersComponent },
  { path: 'me', component: UserProfileComponent },
  { path: 'config', component: OrganisationComponent },
  { path: 'logout', component: LogoutComponent },
  { path: 'add-user', component: AddUserComponent},
  { path: 'edit-user/:id', component: EditUserComponent },
  { path: 'view-user/:id', component: UserDetailsComponent },
  { path: 'edit-site/:id', component: EditSiteComponent },
  { path: 'view-site/:id', component: SiteDetailsComponent },
  { path: 'add-site', component: AddSiteComponent},
  { path: 'add-vehicle', component: AddVehicleComponent },
  { path: 'edit-vehicle/:id', component: EditVehicleComponent },
  { path: 'view-vehicle/:id', component: VehicleDetailsComponent },
  { path: 'vehicles', component: VehicleListComponent },
  { path: 'bowsers', component: BowserListComponent },
  { path: 'add-bowser', component: AddBowserComponent},
  { path: 'view-bowser/:id', component: ViewBowserComponent },
  { path: 'edit-bowser/:id', component: EditBowserComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdminRoutingModule { }
