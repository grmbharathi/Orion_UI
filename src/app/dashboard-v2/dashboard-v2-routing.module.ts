import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { RfidDashboardComponent1 } from '../dashboard/rfid-dashboard/rfid-dashboard.component';
import { ExceptionDashboardComponent1 } from '../dashboard/exception-dashboard/exception-dashboard.component';
import { AllTransactionsComponent2 } from '../dashboard/all-transactions/all-transactions.component';



const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'rfid-dashboard', component: RfidDashboardComponent1 },
  { path: 'exception-dashboard', component: ExceptionDashboardComponent1 },
  { path: 'all-transactions', component: AllTransactionsComponent2 },
]
@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    RouterModule.forChild(routes)
  ],
  exports:[
    RouterModule
  ]
})
export class DashboardV2RoutingModule { }
