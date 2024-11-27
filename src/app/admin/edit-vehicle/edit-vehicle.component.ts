import { Component, OnInit, ViewChild, ViewContainerRef } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { BreadCrumbItem } from '@progress/kendo-angular-navigation';
import { NotificationService } from '@progress/kendo-angular-notification';
import { take } from 'rxjs/operators';
import { AdminService } from '../admin.service';

@Component({
  selector: 'app-edit-vehicle',
  templateUrl: './edit-vehicle.component.html',
  styleUrls: ['./edit-vehicle.component.scss']
})
export class EditVehicleComponent implements OnInit {

  public loading: boolean = false;

  id: any;
  vehicleDetails: any;

  public breadCrumItems: BreadCrumbItem[] = [
    {
      text: "VEHICLES",
      title: "VEHICLES",
    },
    {
      text: "Edit",
      title: "Edit",
    }
  ];
  
  public defaultCountryItem: { } = { };

  public form: FormGroup = new FormGroup({
    equnr:new FormControl('',[Validators.required]),
    description: new FormControl('', [Validators.required]),
    fleetName: new FormControl('', [Validators.required]),
    licenseNo: new FormControl('', [Validators.required]),
    tankCapacity:new FormControl('', [Validators.required]),
    manufacturer: new FormControl(null, [Validators.required]),
    model: new FormControl(null, [Validators.required]),
    site: new FormControl(null, [Validators.required])
  })
  
  @ViewChild("appendTo", { read: ViewContainerRef })
  public appendTo: ViewContainerRef | undefined;

  public manufacturerData: Array<{ id:string,code: string; name: string }> = [];
  public manufacturerD: any;

  public siteData: Array<{ id:string,code: string; name: string }> = [];
  public siteD: any;

  public modelData: Array<{ id:string,code: string; name: string }> = [];
  public modelD: any;

  public checked = true;
  public status:any;
  public enabled = true;

  selectedManufacturer:any;
  selectedModel:any;
  selectedSite:any;

  constructor(private route: ActivatedRoute,
    private adminService: AdminService,
    private router: Router,
    private notificationService: NotificationService) { }

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');
    this.adminService.getVehicleDetailsById(this.id).subscribe(res => {
      this.vehicleDetails = res;

      if(this.vehicleDetails.status == 'Active'){
        this.checked = true;
        this.enabled = true;
      } else {
        this.checked = false;
        this.enabled = false;
      }

      this.selectedManufacturer  = this.vehicleDetails.manufacturer;
      this.selectedModel  = this.vehicleDetails.model;
      this.selectedSite  = this.vehicleDetails.site;

      this.form.patchValue({
        equnr:this.vehicleDetails.equnr,
        description: this.vehicleDetails.description,
        fleetName: this.vehicleDetails.fleetName,
        licenseNo:this.vehicleDetails.licenseNo,
        tankCapacity : this.vehicleDetails.tankCapacity,
        manufacturer: this.vehicleDetails.manufacturer,
        model: this.vehicleDetails.model,
        site: this.vehicleDetails.site,
        status : this.vehicleDetails.status == "Active" ? true:false,
      });

    });
    this.getManufacturers();
    this.getSites();
    this.getModels();
  }


  getManufacturers(){
    this.adminService.getManufacturersList().pipe(take(1)).subscribe(res => {
      this.manufacturerData = res['content'];
      this.manufacturerD = this.manufacturerData.slice();
    })
  }

  getSites(){
    this.adminService.getSitesList().pipe(take(1)).subscribe(res => {
      this.siteData = res['content'];
      this.siteD = this.siteData.slice();
    })
  }

  getModels(){
    this.adminService.getModelsList().pipe(take(1)).subscribe(res => {
      this.modelData = res['content'];
      this.modelD = this.modelData.slice();
    })
  }

  manufacturerSelectionChange(manufacturer:any){
    this.selectedManufacturer = manufacturer;
  }
  
  modelSelectionChange(model:any){
    this.selectedModel= model;
  }

  siteSelectionChange(site:any){
    this.selectedSite = site;
  }
  
  handleFilterForManufacturer(value: string){
    this.manufacturerD = this.manufacturerData.filter(
      (s) => s.name.toLowerCase().indexOf(value.toLowerCase()) !== -1
    );
  }

  handleFilterForModel(value: string){
    this.modelD = this.modelData.filter(
      (s) => s.name.toLowerCase().indexOf(value.toLowerCase()) !== -1
    );
  }

  handleFilterForSite(value: string){
    this.siteD = this.siteData.filter(
      (s) => s.name.toLowerCase().indexOf(value.toLowerCase()) !== -1
    );
  }

  editVehicle() {
    this.loading = true;
    if (!this.form.valid) {
      this.adminService.formErrorNotification(this.appendTo);
      this.loading = false;
      return;
    }
    let data = this.form.getRawValue();
    
    let userData = {
      "id": this.id,
      "equnr":data.equnr,
      "description": data.description,
      "fleetName" : data.fleetName,
      "tankCapacity" : data.tankCapacity,
      "licenseNo":data.licenseNo,
      "site" : this.selectedSite,
      "model" : this.selectedModel,
      "manufacturer" : this.selectedManufacturer,
      "status" : this.status,
      "vehicleId":null
    }

    this.adminService.editVehicle(userData, this.id).subscribe(res => {
      this.router.navigateByUrl('/admin/vehicles');
      this.showSuccess();
      this.loading = false;
    }, err => {
      this.showError(err);
      this.loading = false;
    })
  }

  onBreadCrumbItemClick(item:BreadCrumbItem){
    if(item.text === "VEHICLES"){
      this.router.navigateByUrl("/admin/vehicles");
    }
  }
  
  onChange(value: string): void {    
    if(value){
      this.status = 'Active';
      this.enabled = true;
    } else{
      this.status = 'Inactive';
      this.enabled = false;
    }
  }

  public showSuccess(): void {
    this.notificationService.show({
      content: "Vehicle updated successfully",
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
