import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddNewRfidComponent } from './add-new-rfid/add-new-rfid.component';
import { AllRfidComponent } from './all-rfid/all-rfid.component';
import { ApprovalRfidListComponent } from './approval-rfid-list/approval-rfid-list.component';
import { ApprovedRfidComponent } from './approved-rfid/approved-rfid.component';
import { AuthorisationRfidComponent } from './authorisation-rfid/authorisation-rfid.component';
import { EditRfidComponent } from './edit-rfid/edit-rfid.component';
import { RejectedRfidComponent } from './rejected-rfid/rejected-rfid.component';
import { RfidActionsComponent } from './rfid-actions/rfid-actions.component';
import { RFIDCardsComponent } from './rfidcards.component';
import { ViewRfidComponent } from './view-rfid/view-rfid.component';

const routes: Routes = [
  { path: '', component: RFIDCardsComponent },
  { path: 'add-rfid', component: AddNewRfidComponent },
  { path: 'approval', component: ApprovalRfidListComponent },
  { path: 'approved', component: ApprovedRfidComponent },
  { path: 'rejected', component: RejectedRfidComponent },
  { path: 'all', component: AllRfidComponent },
  { path: 'review-rfid/:rfid_id/:status', component: RfidActionsComponent },
  { path: 'edit-rfid/:rfid_id', component: EditRfidComponent },
  { path: 'view-rfid/:rfid_id/:status', component: ViewRfidComponent },
  { path: 'authorisation', component: AuthorisationRfidComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RFIDCardsRoutingModule { }
