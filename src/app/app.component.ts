import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthConfig, OAuthService } from 'angular-oauth2-oidc';
import { AppConfigService } from './app-config.service';
import { MenuItem, User, UserService } from './core/user.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'orion-ui';
  user?:User;
  menuItem:MenuItem[] = [];

  constructor(
    private oauthService: OAuthService,
    private configService:AppConfigService,
    private userService: UserService,
    private router: Router
  ) {
    let authConfig:AuthConfig = this.configService.authCodeFlowConfig;
    authConfig.redirectUri =  window.location.origin + this.configService.CONTEXT;
    oauthService.configure(this.configService.authCodeFlowConfig);
  }
  ngOnInit(){
      this.checkLogin();
  }
  checkLogin(){
    this.oauthService.events.subscribe(e => {
      console.log("OAUTH EVENT:");
      console.log(e)
    });

    this.oauthService.loadDiscoveryDocumentAndTryLogin({
    }).then(
      () => {
        this.oauthService.tryLogin();
      }
    ).then(
      () => {
        console.log("Has Valid Token:" + this.oauthService.hasValidAccessToken());
        if (!this.oauthService.hasValidAccessToken()) {
          this.oauthService.initCodeFlow();
        } else {
          this.oauthService.setupAutomaticSilentRefresh();
          this.userService.fetchMyProfile().subscribe(
            (user:User)=>{
              this.user=user;
              this.user.menu.forEach(menuItem=>{
                    menuItem.selected = false;
                    menuItem.level = 1;
                    menuItem.parent = true;
                    menuItem.expanded = false;
                    menuItem.children?.forEach(child=>{
                      child.level=1;
                      child.parent = false;
                    });
              })
              this.menuItem = this.user.menu;
              // console.log("---MenuItems", JSON.stringify(this.menuItem));
            }
          )
        }
      }
    );
  }
}
