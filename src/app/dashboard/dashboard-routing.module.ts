import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AllTransactionsComponent } from './all-transactions/all-transactions.component';
import { DashboardComponent } from './dashboard.component';
import { ExceptionDashboardComponent } from './exception-dashboard/exception-dashboard.component';
import { RfidDashboardComponent } from './rfid-dashboard/rfid-dashboard.component';

const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'rfid-dashboard', component: RfidDashboardComponent },
  { path: 'exception-dashboard', component: ExceptionDashboardComponent },
  { path: 'all-transactions', component: AllTransactionsComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DashboardRoutingModule { }
