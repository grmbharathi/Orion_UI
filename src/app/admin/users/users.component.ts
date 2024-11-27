import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { GridDataResult, PageChangeEvent } from '@progress/kendo-angular-grid';
import { TextBoxComponent } from '@progress/kendo-angular-inputs';
import { CompositeFilterDescriptor, SortDescriptor } from '@progress/kendo-data-query';
import { debounceTime, take } from 'rxjs/operators';
import { filterToQueryParam, Sort } from 'src/app/core/api.types';
import { AdminComponent } from '../admin.component';
import { AdminService } from '../admin.service';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.scss']
})
export class UsersComponent implements OnInit {

  public users: any[] = [];
  public gridView!: GridDataResult;
  public sort!: Sort;
  public filter!: CompositeFilterDescriptor;
  public page = 0;
  public skip = 0;
  public size = 10;
  public loading: boolean = false;
  public query:any = '';

  @ViewChild('txtSearchStringInput', { static: false })
  set txtSearchStringInput(txtSearchStringInput: TextBoxComponent) {
    if (txtSearchStringInput) {
      txtSearchStringInput.valueChange
        .pipe(
          debounceTime(1000)
        ).subscribe(
          (q: any) => {
            this.query = q;
            this.loadUsersData(this.query,this.size, this.page, this.sort, this.filter);
          });
    }
  }

  constructor(private adminService: AdminService,
    private router: Router) { }

  ngOnInit(): void {
    this.loadUsersData(this.query,this.size, this.page, this.sort, this.filter);
  }

  public pageChange(event: PageChangeEvent): void {
    this.skip = event.skip;
    this.size = event.take;
    this.page = ((event.skip + event.take) / event.take) - 1;
    this.loadUsersData(this.query,this.size, this.page, this.sort, this.filter);
  }
  
  public sortChange(sort: SortDescriptor[]): void {
    this.sort = {'field':sort[0].field, 'dir':sort[0].dir};
    this.loadUsersData(this.query,this.size, this.page, this.sort, this.filter);
  }

  public filterChange(filter: CompositeFilterDescriptor): void {
    this.filter = filter;
    this.loadUsersData(this.query,this.size, this.page, this.sort, this.filter);
  }

  loadUsersData(query:any,size: any, page: any, sort: any, filter: any): void {
    this.loading = true;
    this.adminService.getUsersData(query,size, page, sort, 
        filter?filterToQueryParam(filter):[]
      ).pipe(take(1)).subscribe(res => {
      this.users = res['content'];
      this.gridView = {
        data: this.users,
        total: res['page']['totalElements']
      };
      this.loading = false;
    }, err => {
      console.log(err);
    })
  }

  editHandler(event: any){
    this.router.navigateByUrl(`/admin/edit-user/${event.dataItem.id}`)  
  }

  viewHandler(event: any){
    this.router.navigateByUrl(`/admin/view-user/${event.dataItem.id}`)  
  }
}
