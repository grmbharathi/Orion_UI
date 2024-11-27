import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { BreadCrumbItem } from '@progress/kendo-angular-navigation';
import { take } from 'rxjs/operators';
import { AdminService } from '../admin.service';

@Component({
  selector: 'app-site-details',
  templateUrl: './site-details.component.html',
  styleUrls: ['./site-details.component.scss']
})
export class SiteDetailsComponent implements OnInit {

  public breadCrumItems: BreadCrumbItem[] = [
    {
      text: "SITES",
      title: "SITES",
    },
    {
      text: "View",
      title: "View",
    }
  ];

  id: any;
  siteDetails: any = [];
  public loading: boolean = false;
  public form: FormGroup = new FormGroup({

  })

  constructor(private route: ActivatedRoute,
    private adminService: AdminService,
    private router: Router) { }

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');
    this.getSiteDetailsById(this.id);
  }
  getSiteDetailsById(id:any){
    this.adminService.getSiteDetailsById(id).pipe(take(1)).subscribe(res => {
      this.siteDetails = res;
    }) 
  }
  onBreadCrumbItemClick(item:BreadCrumbItem){
    if(item.text === "SITES"){
      this.router.navigateByUrl("/admin/sites");
    }
  }
}
