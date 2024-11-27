import { Component, OnInit, ViewChild, ViewContainerRef } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { BreadCrumbItem } from '@progress/kendo-angular-navigation';
import { OAuthService } from 'angular-oauth2-oidc';
import { take } from 'rxjs/operators';
import { User, UserService } from 'src/app/core/user.service';
import { AdminService } from '../admin.service';
import { NotificationService } from '@progress/kendo-angular-notification';
import { AvatarFill } from "@progress/kendo-angular-layout";

@Component({
  selector: 'app-user-profile',
  templateUrl: './user-profile.component.html',
  styleUrls: ['./user-profile.component.scss']
})

export class UserProfileComponent implements OnInit {

  public fillOptions: Array<AvatarFill> = ["outline"];

  title = 'orion-ui';
  user?:User;
  userDetails: any = [];
  public loading: boolean = false;
  public resetPasswordButton: boolean = false;
  public disabledResetPasswordButton: boolean = true;

  public breadCrumItems: BreadCrumbItem[] = [
    {
      text: "Home",
      title: "Home",
      icon: "home",
    },
    {
      text: "My Profile",
      title: "My Profile",
    }
  ];
  
  @ViewChild("appendTo", { read: ViewContainerRef })
  public appendTo: ViewContainerRef | undefined;

  public form: FormGroup = new FormGroup({
    password:new FormControl('',[Validators.required,Validators.pattern('^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$'),Validators.minLength(8)]),
    confirmPassword:new FormControl('',[Validators.required]),
    site: new FormControl(null, [])
  })

  constructor(private oauthService: OAuthService,
    private userService: UserService,
    private router: Router,
    private adminService:AdminService,
    private notificationService: NotificationService) { }
    
  ngOnInit(): void {
    this.oauthService.events.subscribe(e => {});

    this.oauthService.loadDiscoveryDocumentAndTryLogin({
    }).then(
      () => {
        this.oauthService.tryLogin();
      }
    ).then(
      () => {
        if (!this.oauthService.hasValidAccessToken()) {
          this.oauthService.initCodeFlow();
        } else {
          this.oauthService.setupAutomaticSilentRefresh();
          this.userService.fetchMyProfile().subscribe( res => {
            this.userDetails = res;
            this.form.patchValue({
              site: this.userDetails.sites,
            });
          }
          )
        }
      }
    );
  }

  onBreadCrumbItemClick(item:BreadCrumbItem){
    if(item.text === "Home"){
      this.router.navigateByUrl("/admin/me");
    }
  }

  resetPasswordForm(){
    this.loading = true;
    this.resetPasswordButton = true;
    this.loading = false;
    this.disabledResetPasswordButton=false;
  }

  resetPasswordSubmit(){
    let data = this.form.getRawValue();
    
    if(data.password != data.confirmPassword){
      this.adminService.passwordErrorNotification(this.appendTo);
      return;
    }

    let userData = {
      "password":data.password,
      "confirmPassword":data.confirmPassword
    }
    this.adminService.resetPassword(userData, this.userDetails.idmRefId).pipe(take(1)).subscribe(res => {
      this.router.navigateByUrl('/admin/me');
      this.showSuccess();
    }, err => {
      this.showError(err);
    })
  }

  public showSuccess(): void {
    this.notificationService.show({
      content: "Password updated successfully",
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
