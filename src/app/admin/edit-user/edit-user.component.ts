import { Component, OnInit, ViewChild, ViewContainerRef } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { DropDownFilterSettings } from '@progress/kendo-angular-dropdowns';
import { BreadCrumbItem } from '@progress/kendo-angular-navigation';
import { take } from 'rxjs/operators';
import { AdminService } from '../admin.service';
import { NotificationService } from '@progress/kendo-angular-notification';

@Component({
  selector: 'app-edit-user',
  templateUrl: './edit-user.component.html',
  styleUrls: ['./edit-user.component.scss']
})
export class EditUserComponent implements OnInit {

  public loading: boolean = false;

  id: any;
  userDetails: any;
  public siteData: Array<{ id:string, name: string }> = [];
  selectedSite:any;
  selectedCountry:any;

  public breadCrumItems: BreadCrumbItem[] = [
    {
      text: "USERS",
      title: "USERS",
    },
    {
      text: "Edit",
      title: "Edit",
    }
  ];
  
  public defaultCountryItem: { } = { };

  public form: FormGroup = new FormGroup({
    firstName: new FormControl('', [Validators.required]),
    lastName: new FormControl('', [Validators.required]),
    userName: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required,Validators.email,Validators.pattern('^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$')]), 
    houseNumber: new FormControl('', []),
    street: new FormControl('', []),
    addressLine1: new FormControl('', []),
    state: new FormControl('', []),
    city: new FormControl('', []),
    country: new FormControl(null, []),
    role: new FormControl(null, []),
    zipCode: new FormControl('', [Validators.minLength(6),Validators.maxLength(6)]),
    status : new FormControl('', [Validators.required]),
    site: new FormControl(null, [Validators.required])
  })
  
  @ViewChild("appendTo", { read: ViewContainerRef })
  public appendTo: ViewContainerRef | undefined;

  public countryData: Array<{ id:string,code: string; name: string  }> = [];
  public countryD: any;

  public rolesData: Array<{ id:string,name: string }> = [];

  // public rolesData: Array<{ id:string, name: string }> = [
  //   {id: "ADMINISTRATOR", name: "ADMINISTRATOR"},
  //   {id: "APPROVER", name: "APPROVER"},
  //   {id: "AUTHORISER", name: "AUTHORISER"},
  //   {id: "OPERATOR", name: "OPERATOR"},
  //   {id: "SUPERADMIN", name: "SUPERADMIN"}
  // ];

  constructor(private route: ActivatedRoute,
    private adminService: AdminService,
    private router: Router,
    private notificationService: NotificationService) { }
    public checked = true;
    public status:any;
    public enabled = true;

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');
    this.adminService.getUserDetailsById(this.id).subscribe(res => {
      this.userDetails = res;

      if(this.userDetails.status == 'ACTIVE'){
        this.checked = true;
        this.enabled = true;
      } else {
        this.checked = false;
        this.enabled = false;
      }
      this.selectedCountry  = this.userDetails.address.country;
      this.form.patchValue({
        firstName: this.userDetails.firstName,
        userName: this.userDetails.userName,
        lastName:this.userDetails.lastName,
        email : this.userDetails.email,
        houseNumber : this.userDetails.address.houseNumber,
        addressLine1 : this.userDetails.address.addressLine1,
        zipCode:this.userDetails.address.zipCode,
        street:this.userDetails.address.street,
        city:this.userDetails.address.city,
        state:this.userDetails.address.state,
        country: this.userDetails.address.country,
        role: {id:this.userDetails.role.id, name:this.userDetails.role.name } ,
        status : this.userDetails.status == "ACTIVE" ? true:false,
        site: this.userDetails.sites,
      });

    });
    this.getCountries();
    this.getSites();
    this.getRoles();
  }
  
  getSites(){
    this.adminService.getSitesList().pipe(take(1)).subscribe(res => {
      this.siteData = res['content']
    })
  }

  getCountries(){
    this.adminService.getCountriesList().pipe(take(1)).subscribe(res => {
      this.countryData = res['content'];
      this.countryD = this.countryData.slice();
    })
  }


  selectionChange(country:any){
    this.selectedCountry = country;
  }

  handleFilter(value: string){
    this.countryD = this.countryData.filter(
      (s) => s.name.toLowerCase().indexOf(value.toLowerCase()) !== -1
    );
  }

  editUser() {
    this.loading = true;
    if (!this.form.valid) {
      this.adminService.formErrorNotification(this.appendTo);
      this.loading = false;
      return;
    }

    let data = this.form.getRawValue();
    if(this.enabled == true){
      this.status = 'ACTIVE';
    } else {
      this.status = 'INACTIVE';
    }

    let userData = {
      "id": this.id,
      "firstName": data.firstName,
      "lastName" : data.lastName,
      "userName" : data.userName,
      "status" : this.status,
      "email" : data.email,
      "role":data.role,
      "address" : {
        "houseNumber" : data.houseNumber,
        "addressLine1" : data.addressLine1,
        "street" : data.street,
        "city" : data.city,
        "state" : data.state,
        "country" :this.selectedCountry,
        "zipCode":data.zipCode
      },
      "sites" : data.site,
      enabled:this.enabled
    }
    this.adminService.editUser(userData, this.id).subscribe(res => {
      this.router.navigateByUrl('/admin/users');
      this.showSuccess();
      this.loading = false;
    }, err => {
      this.showError(err);
      this.loading = false;
    })
  }

  onBreadCrumbItemClick(item:BreadCrumbItem){
    if(item.text === "USERS"){
      this.router.navigateByUrl("/admin/users");
    }

  }

  onChange(value: string): void {    
    if(value){
      this.status = 'ACTIVE';
      this.enabled = true;
    } else{
      this.status = 'INACTIVE';
      this.enabled = false;
    }
  }

  public siteFilterSetting: DropDownFilterSettings = {
    caseSensitive: false,
    operator: "startsWith",
  };

  public siteSelectionChange(value: any): void {
    this.selectedSite = value;
  }

  getRoles(){
    this.adminService.getRolesList().pipe(take(1)).subscribe(res => {
      this.rolesData = res['content'];
    })
  }

  public showSuccess(): void {
    this.notificationService.show({
      content: "User updated successfully",
      hideAfter: 4000,
      position: { horizontal: "center", vertical: "top" },
      animation: { type: "fade", duration: 400 },
      type: { style: "success", icon: true },
    });
  }

  public showError(error:any): void {
    this.notificationService.show({
      content: error.error.message,
      hideAfter: 4000,
      position: { horizontal: "center", vertical: "top" },
      animation: { type: "fade", duration: 400 },
      type: { style: "error", icon: true },
    });
  }
}
