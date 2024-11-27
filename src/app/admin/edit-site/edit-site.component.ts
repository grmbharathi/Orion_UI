import {Component, OnInit, ViewChild, ViewContainerRef} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {BreadCrumbItem} from '@progress/kendo-angular-navigation';
import {NotificationService} from '@progress/kendo-angular-notification';
import {take} from 'rxjs/operators';
import {AdminService} from '../admin.service';

@Component({
  selector: 'app-edit-site',
  templateUrl: './edit-site.component.html',
  styleUrls: ['./edit-site.component.scss']
})
export class EditSiteComponent implements OnInit {

  public loading: boolean = false;

  id: any;
  siteDetails: any;
  selectedCountry: any;

  public breadCrumItems: BreadCrumbItem[] = [
    {
      text: "SITES",
      title: "SITES",
    },
    {
      text: "Edit",
      title: "Edit",
    }
  ];

  public form: FormGroup = new FormGroup({
    name: new FormControl('', [Validators.required]),
    code: new FormControl('', [Validators.required]),
    managerEmailIds: new FormControl('', []),
    houseNumber: new FormControl('', []),
    street: new FormControl('', []),
    addressLine1: new FormControl('', []),
    state: new FormControl('', []),
    city: new FormControl('', []),
    zipCode: new FormControl('', []),
    country: new FormControl(null, []),
  })

  @ViewChild("appendTo", {read: ViewContainerRef})
  public appendTo: ViewContainerRef | undefined;

  public countryData: Array<{ id: string, code: string; name: string }> = [];
  public countryD: any;


  constructor(private route: ActivatedRoute,
              private adminService: AdminService,
              private router: Router,
              private notificationService: NotificationService) {
  }

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');
    this.adminService.getSiteDetailsById(this.id).subscribe(res => {
      this.siteDetails = res;
      this.selectedCountry = this.siteDetails.address.country;
      this.form.patchValue({
        name: this.siteDetails.name,
        code: this.siteDetails.code,
        managerEmailIds: this.siteDetails.managerEmailIds,
        houseNumber: this.siteDetails.address.houseNumber,
        addressLine1: this.siteDetails.address.addressLine1,
        zipCode: this.siteDetails.address.zipCode,
        street: this.siteDetails.address.street,
        city: this.siteDetails.address.city,
        state: this.siteDetails.address.state,
        country: this.siteDetails.address.country,
      });

    });
    this.getCountries();
  }

  getCountries() {
    this.adminService.getCountriesList().pipe(take(1)).subscribe(res => {
      this.countryData = res['content']
      // set form control value here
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

  editSite() {
    this.loading = true;
    if (!this.form.valid) {
      this.adminService.formErrorNotification(this.appendTo);
      this.loading = false;
      return;
    }
    let data = this.form.getRawValue();

    let siteData = {
      "id": this.id,
      "name": data.name,
      "code": data.code,
      "managerEmailIds": data.managerEmailIds,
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

    this.adminService.editSite(siteData, this.id).subscribe(res => {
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
      content: "Site updated successfully",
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
