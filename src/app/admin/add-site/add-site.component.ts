import {Component, OnInit, ViewChild, ViewContainerRef} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {Router} from '@angular/router';
import {BreadCrumbItem} from '@progress/kendo-angular-navigation';
import {NotificationService} from '@progress/kendo-angular-notification';
import {take} from 'rxjs/operators';
import {AdminService} from '../admin.service';

@Component({
  selector: 'app-add-site',
  templateUrl: './add-site.component.html',
  styleUrls: ['./add-site.component.scss']
})
export class AddSiteComponent implements OnInit {

  public loading: boolean = false;

  public breadCrumItems: BreadCrumbItem[] = [
    {
      text: "SITES",
      title: "SITES",
    },
    {
      text: "New",
      title: "New",
    }
  ];

  @ViewChild("appendTo", {read: ViewContainerRef})

  public appendTo: ViewContainerRef | undefined;

  public form: FormGroup = new FormGroup({
    name: new FormControl('', [Validators.required]),
    houseNumber: new FormControl('', []),
    street: new FormControl('', []),
    addressLine1: new FormControl('', []),
    state: new FormControl('', []),
    city: new FormControl('', []),
    zipCode: new FormControl('', [])
  })

  public countryData: Array<{ id: string, code: string; name: string }> = [];
  public countryD: any;

  constructor(
    private adminService: AdminService,
    private router: Router,
    private notificationService: NotificationService) {
  }

  selectedCountry: any;

  ngOnInit(): void {
    this.getCountries();
  }

  getCountries() {
    this.adminService.getCountriesList().pipe(take(1)).subscribe(res => {
      this.countryData = res['content']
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

  saveSite() {
    this.loading = true;
    if (!this.form.valid) {
      this.adminService.formErrorNotification(this.appendTo);
      this.loading = false;
      return;
    }
    let data = this.form.getRawValue();
    let userData = {
      "name": data.name,
      "address": {
        "houseNumber": data.houseNumber,
        "addressLine1": data.addressLine1,
        "street": data.street,
        "city": data.city,
        "state": data.state,
        "country": this.selectedCountry,
        "zipCode": data.zipCode
      }
    }

    this.adminService.createSite(userData).pipe(take(1)).subscribe(res => {
      this.router.navigateByUrl('/admin/sites');
      this.showSuccess();
      this.loading = false;
    }, err => {
      this.showError(err);
      this.loading = false;
    })
  }

  onBreadCrumbItemClick(item: BreadCrumbItem) {
    if (item.text === "SITES") {
      this.router.navigateByUrl("/admin/sites");
    }
  }

  public showSuccess(): void {
    this.notificationService.show({
      content: "Site created successfully",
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
