import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'admin', loadChildren: () => import('./admin/admin.module').then(m => m.AdminModule) },
  { path: 'cards', loadChildren: () => import('./rfidcards/rfidcards.module').then(m => m.RFIDCardsModule) },
  { path: 'dashboard', loadChildren: () => import('./dashboard-v2/dashboard-v2.module').then(m => m.DashboardV2Module) },
  { path: 'plans', loadChildren: () => import('./planning/planning.module').then(m => m.PlanningModule) }];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
