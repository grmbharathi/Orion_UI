import {Component, OnInit, ViewChild, ViewContainerRef} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {Router} from '@angular/router';
import {BreadCrumbItem} from '@progress/kendo-angular-navigation';
import {NotificationService} from '@progress/kendo-angular-notification';
import {take} from 'rxjs/operators';
import {AdminService} from '../admin.service';

@Component({
  selector: 'app-add-vehicle',
  templateUrl: './add-vehicle.component.html',
  styleUrls: ['./add-vehicle.component.scss']
})

export class AddVehicleComponent implements OnInit {

  public loading: boolean = false;

  public breadCrumItems: BreadCrumbItem[] = [
    {
      text: "VEHICLES",
      title: "VEHICLES",
    },
    {
      text: "New",
      title: "New",
    }
  ];

  @ViewChild("appendTo", {read: ViewContainerRef})
  public appendTo: ViewContainerRef | undefined;

  public form: FormGroup = new FormGroup({
    equnr: new FormControl('', [Validators.required]),
    description: new FormControl('', [Validators.required]),
    fleetName: new FormControl('', [Validators.required]),
    licenseNo: new FormControl('', [Validators.required]),
    tankCapacity: new FormControl('', [Validators.required]),
    manufacturer: new FormControl(null, [Validators.required]),
    model: new FormControl(null, [Validators.required]),
    site: new FormControl(null, [Validators.required]),
    status: new FormControl(null, [Validators.required])
  })

  selectedManufacturer: any;
  selectedModel: any;
  selectedSite: any;

  constructor(
    private adminService: AdminService,
    private router: Router,
    private notificationService: NotificationService) {
  }

  public statusData: Array<{ id: string, name: string }> = [
    {id: "Active", name: "Active"},
    {id: "Inactive", name: "Inactive"}
  ];

  selectedStatus: any;
  public checked = true;
  public status: any;
  public enabled = true;

  public manufacturerData: Array<{ id: string, code: string; name: string }> = [];
  public manufacturerD: any;

  public modelData: Array<{ id: string, code: string; name: string }> = [];
  public modelD: any;

  public siteData: Array<{ id: string, code: string; name: string }> = [];
  public siteD: any;

  ngOnInit(): void {
    this.getManufacturers();
    this.getSites();
    this.getModels();
  }

  getManufacturers() {
    this.adminService.getManufacturersList().pipe(take(1)).subscribe(res => {
      this.manufacturerData = res['content'];
      this.manufacturerD = this.manufacturerData.slice();
    })
  }

  getSites() {
    this.adminService.getSitesList().pipe(take(1)).subscribe(res => {
      this.siteData = res['content'];
      this.siteD = this.siteData.slice();
    })
  }

  getModels() {
    this.adminService.getModelsList().pipe(take(1)).subscribe(res => {
      this.modelData = res['content'];
      this.modelD = this.modelData.slice();
    })
  }

  manufacturerSelectionChange(manufacturer: any) {
    this.selectedManufacturer = manufacturer;
  }

  handleFilterForManufacturer(value: string) {
    this.manufacturerD = this.manufacturerData.filter(
      (s) => s.name.toLowerCase().indexOf(value.toLowerCase()) !== -1
    );
  }

  handleFilterForModel(value: string) {
    this.modelD = this.modelData.filter(
      (s) => s.name.toLowerCase().indexOf(value.toLowerCase()) !== -1
    );
  }

  handleFilterForSite(value: string) {
    this.siteD = this.siteData.filter(
      (s) => s.name.toLowerCase().indexOf(value.toLowerCase()) !== -1
    );
  }

  modelSelectionChange(model: any) {
    this.selectedModel = model;
  }

  siteSelectionChange(site: any) {
    this.selectedSite = site;
  }

  statusSelectionChange(status: any) {
    this.selectedStatus = status;
  }


  saveVehicle() {
    this.loading = true;
    if (!this.form.valid) {
      this.adminService.formErrorNotification(this.appendTo);
      this.loading = false;
      return;
    }
    let data = this.form.getRawValue();

    if (this.checked) {
      this.status = 'Active';
      this.checked = true;
      this.enabled = true;
    } else {
      this.checked = false;
      this.enabled = false;
      this.status = 'Inactive';
    }

    let userData = {
      "equnr": data.equnr,
      "description": data.description,
      "fleetName": data.fleetName,
      "tankCapacity": data.tankCapacity,
      "licenseNo": data.licenseNo,
      "site": this.selectedSite,
      "model": this.selectedModel,
      "manufacturer": this.selectedManufacturer,
      "status": this.status,
      "vehicleId": null
    }

    this.adminService.createVehicle(userData).pipe(take(1)).subscribe(res => {
      this.router.navigateByUrl('/admin/vehicles');
      this.showSuccess();
      this.loading = false;
    }, err => {
      this.showError(err);
      this.loading = false;
    })
  }

  onBreadCrumbItemClick(item: BreadCrumbItem) {
    if (item.text === "VEHICLES") {
      this.router.navigateByUrl("/admin/vehicles");
    }

  }

  onChange(value: string): void {
    if (value) {
      this.status = 'Active';
      this.enabled = true;
    } else {
      this.status = 'Inactive';
      this.enabled = false;
    }
  }

  public showSuccess(): void {
    this.notificationService.show({
      content: "Vehicle created successfully",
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
