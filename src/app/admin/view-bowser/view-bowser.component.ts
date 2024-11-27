import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BreadCrumbItem } from '@progress/kendo-angular-navigation';
import { take } from 'rxjs/operators';
import { AdminService } from '../admin.service';

@Component({
  selector: 'app-view-bowser',
  templateUrl: './view-bowser.component.html',
  styleUrls: ['./view-bowser.component.scss']
})
export class ViewBowserComponent implements OnInit {

  public breadCrumItems: BreadCrumbItem[] = [
    {
      text: "Bowser",
      title: "Bowser",
    },
    {
      text: "View",
      title: "View",
    }
  ];
  id: any;
  bowserDetails: any = [];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private adminService: AdminService,
  ) { }

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');
    this.getBowserDetailsById(this.id);
  }

  getBowserDetailsById(id: any) {
    this.adminService.getBowserDetailsById(id).pipe(take(1)).subscribe(res => {
      this.bowserDetails = res;
    })
  }

  onBreadCrumbItemClick(item: BreadCrumbItem) {
    if (item.text === "Bowser") {
      this.router.navigateByUrl("/admin/bowsers");
    }
  }

}
