import {Component, OnInit, ViewChild, ViewContainerRef} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {Router} from '@angular/router';
import {DropDownFilterSettings} from '@progress/kendo-angular-dropdowns';
import {BreadCrumbItem} from '@progress/kendo-angular-navigation';
import {NotificationService} from '@progress/kendo-angular-notification';
import {take} from 'rxjs/operators';
import {AdminService} from '../admin.service';

@Component({
  selector: 'app-add-user',
  templateUrl: './add-user.component.html',
  styleUrls: ['./add-user.component.scss']
})
export class AddUserComponent implements OnInit {

  public loading: boolean = false;

  selectedSite: any;
  public siteData: Array<{ id: string, name: string }> = [];

  public breadCrumItems: BreadCrumbItem[] = [
    {
      text: "USERS",
      title: "USERS",
    },
    {
      text: "New",
      title: "New",
    }
  ];

  @ViewChild("appendTo", {read: ViewContainerRef})
  public appendTo: ViewContainerRef | undefined;

  public form: FormGroup = new FormGroup({
    firstName: new FormControl('', [Validators.required]),
    lastName: new FormControl('', [Validators.required]),
    userName: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required, Validators.email, Validators.pattern('^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$')]),
    password: new FormControl('', [Validators.required, Validators.pattern('^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$'), Validators.minLength(8)]),
    confirmPassword: new FormControl('', [Validators.required]),
    site: new FormControl('', [Validators.required]),
    status: new FormControl(null, [Validators.required]),
    houseNumber: new FormControl('', []),
    street: new FormControl('', []),
    addressLine1: new FormControl('', []),
    state: new FormControl('', []),
    city: new FormControl('', []),
    roles: new FormControl(null, [Validators.required]),
    zipCode: new FormControl('', [Validators.minLength(6), Validators.maxLength(6)])
  })

  constructor(
    private adminService: AdminService,
    private router: Router,
    private notificationService: NotificationService) {
  }

  public countryData: Array<{ id: string, code: string; name: string }> = [];
  public countryD: any;

  public rolesData: Array<{ id: string, name: string }> = [];

  // public rolesData: Array<{ id:string, name: string }> = [
  //   {id: "1", name: "ADMINISTRATOR"},
  //   {id: "2", name: "APPROVER"},
  //   {id: "3", name: "AUTHORISER"},
  //   {id: "4", name: "OPERATOR"},
  //   {id: "5", name: "SUPER ADMIN (HETRONIC USER)"}
  // ];

  public statusData: Array<{ id: string, name: string }> = [
    {id: "ACTIVE", name: "ACTIVE"},
    {id: "INACTIVE", name: "INACTIVE"}
  ];

  selectedCountry: any;
  selectedRole: any;
  selectedStatus: any;

  public checked = true;
  public status: any;
  public enabled = true;

  ngOnInit(): void {
    this.getCountries();
    this.getSites();
    this.getRoles();
  }

  getRoles() {
    this.adminService.getRolesList().pipe(take(1)).subscribe(res => {
      this.rolesData = res['content'];
    })
  }

  getSites() {
    this.adminService.getSitesList().pipe(take(1)).subscribe(res => {
      this.siteData = res['content'];
    })
  }

  getCountries() {
    this.adminService.getCountriesList().pipe(take(1)).subscribe(res => {
      this.countryData = res['content'];
      this.countryD = this.countryData.slice();
    })
  }

  selectionChange(country: any) {
    this.selectedCountry = country;
  }

  handleFilter(value: string) {
    this.countryD = this.countryData.filter(
      (s) => s.name.toLowerCase().indexOf(value.toLowerCase()) !== -1
    );
  }


  roleSelectionChange(role: any) {
    this.selectedRole = role;
  }

  statusSelectionChange(status: any) {
    this.selectedStatus = status;
  }

  saveUser() {
    this.loading = true;
    if (!this.form.valid) {
      this.adminService.formErrorNotification(this.appendTo);
      this.loading = false;
      return;
    }
    let data = this.form.getRawValue();

    if (data.password != data.confirmPassword) {
      this.adminService.passwordErrorNotification(this.appendTo);
      this.loading = false;
      return;
    }

    if (this.checked) {
      this.status = 'ACTIVE';
      this.checked = true;
      this.enabled = true;
    } else {
      this.checked = false;
      this.enabled = false;
      this.status = 'INACTIVE';
    }

    let userData = {
      "firstName": data.firstName,
      "lastName": data.lastName,
      "userName": data.userName,
      "email": data.email,
      "role": this.selectedRole,
      "password": data.password,
      "confirmPassword": data.confirmPassword,
      "status": this.status,
      "address": {
        "houseNumber": data.houseNumber,
        "addressLine1": data.addressLine1,
        "street": data.street,
        "city": data.city,
        "state": data.state,
        "country": this.selectedCountry,
        "zipCode": data.zipCode
      },
      "sites": this.selectedSite,
      enabled: this.enabled
    }

    this.adminService.createUser(userData).pipe(take(1)).subscribe(res => {
      this.router.navigateByUrl('/admin/users');
      this.showSuccess();
      this.loading = false;
    }, err => {
      this.showError(err);
      this.loading = false;
    })
  }

  onBreadCrumbItemClick(item: BreadCrumbItem) {
    if (item.text === "USERS") {
      this.router.navigateByUrl("/admin/users");
    }
  }

  onChange(value: string): void {
    if (value) {
      this.status = 'ACTIVE';
      this.enabled = true;
    } else {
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


  public showSuccess(): void {
    this.notificationService.show({
      content: "User created successfully",
      hideAfter: 4000,
      position: {horizontal: "center", vertical: "top"},
      animation: {type: "fade", duration: 400},
      type: {style: "success", icon: true},
    });
  }

  public showError(error: any): void {
    this.notificationService.show({
      content: error.error.message,
      hideAfter: 4000,
      position: {horizontal: "center", vertical: "top"},
      animation: {type: "fade", duration: 400},
      type: {style: "error", icon: true},
    });
  }
}
