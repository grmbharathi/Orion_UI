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
            console.log("OAUTH EVENT:", e);
            if (e.type === 'token_received' || e.type === 'token_refreshed') {
                this.loadUserProfile();
            }
        });

        this.oauthService.loadDiscoveryDocumentAndTryLogin().then(() => {
            if(this.oauthService.hasValidAccessToken()) {
                console.log("User is authenticated ✅");
                console.log("Access Token:", this.oauthService.getAccessToken());
                console.log("User is authenticated, loading profile...")
                this.oauthService.setupAutomaticSilentRefresh();
                this.loadUserProfile();
            } else {
                console.log("No valid token, redirecting to login...")
                this.oauthService.initCodeFlow();
            }
        }).catch(error => {
            console.error("Error during login check ", error);
        });
    }

    loadUserProfile() {
        console.log("Calling fetchMyProfile()...");
        this.userService.fetchMyProfile().subscribe(
            (user:User)=>{
                console.log("Profile fetched successfully:", user);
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
                });
                this.menuItem = this.user.menu;

                if(this.router.url === '/') {
                    this.router.navigate(['/dashboard']);
                }
            },
            err => {
                console.error("Error fetching profile from backend:", err);
            }
        )
    }
}
