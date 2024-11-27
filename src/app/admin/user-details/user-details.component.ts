import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { GridDataResult } from '@progress/kendo-angular-grid';
import { BreadCrumbItem } from '@progress/kendo-angular-navigation';
import { take } from 'rxjs/operators';
import { Sort } from 'src/app/core/api.types';
import { AdminService } from '../admin.service';

@Component({
  selector: 'app-user-details',
  templateUrl: './user-details.component.html',
  styleUrls: ['./user-details.component.scss']
})
export class UserDetailsComponent implements OnInit {

  public breadCrumItems: BreadCrumbItem[] = [
    {
      text: "USERS",
      title: "USERS",
    },
    {
      text: "View",
      title: "View",
    }
  ];

  id: any;
  userDetails: any = [];
  public loading: boolean = false;
  public form: FormGroup = new FormGroup({
    site: new FormControl(null, [])
  })
  constructor(private route: ActivatedRoute,
    private adminService: AdminService,
    private router: Router) { }

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');
    this.getUserDetailsById(this.id);

    
  }
  
  getUserDetailsById(id : any){
    this.adminService.getUserDetailsById(id).pipe(take(1)).subscribe(res => {
      this.userDetails = res;

      this.form.patchValue({
        site: this.userDetails.sites,
      });

    }) 
  }
  onBreadCrumbItemClick(item:BreadCrumbItem){
    if(item.text === "USERS"){
      this.router.navigateByUrl("/admin/users");
    }
  }
}
