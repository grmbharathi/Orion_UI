import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { GridDataResult } from '@progress/kendo-angular-grid';
import { BreadCrumbItem } from '@progress/kendo-angular-navigation';
import { take } from 'rxjs/operators';
import { Sort } from 'src/app/core/api.types';
import { AdminService } from '../admin.service';

@Component({
  selector: 'app-vehicle-details',
  templateUrl: './vehicle-details.component.html',
  styleUrls: ['./vehicle-details.component.scss']
})
export class VehicleDetailsComponent implements OnInit {

  public breadCrumItems: BreadCrumbItem[] = [
    {
      text: "VEHICLES",
      title: "VEHICLES",
    },
    {
      text: "View",
      title: "View",
    }
  ];

  id: any;
  vehicleRequestDetails: any = [];
  public loading: boolean = false;

  constructor(private route: ActivatedRoute,
    private adminService : AdminService,
    private router: Router) { }

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');
    this.getVehicleDetailsById(this.id);
  }

  getVehicleDetailsById(id : any){
    // call service 
    this.adminService.getVehicleDetailsById(id).pipe(take(1)).subscribe(res => {
      this.vehicleRequestDetails = res;
    }) 
  }
  onBreadCrumbItemClick(item:BreadCrumbItem){
    if(item.text === "VEHICLES"){
      this.router.navigateByUrl("/admin/vehicles");
    }

  }

}
