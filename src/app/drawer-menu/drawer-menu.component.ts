import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DrawerSelectEvent, DrawerItem, DrawerItemExpandedFn } from '@progress/kendo-angular-layout';
import { MenuItem, User } from '../core/user.service';
import { logoutIcon, userIcon } from "@progress/kendo-svg-icons";

@Component({
  selector: 'app-drawer-menu',
  templateUrl: './drawer-menu.component.html',
  styleUrls: ['./drawer-menu.component.scss']
})

export class DrawerMenuComponent implements OnInit {
  public expandedIndices = [6];

  public isItemExpanded: DrawerItemExpandedFn = (item): boolean => {
    console.log("itemExpanded--->", item);
    return this.expandedIndices.indexOf(item.id) >= 0;
  };

  public isClassSet = 'displayNone';
  public drawerSize = 'drawer__content__class';
  public isMenuToggle: boolean=false;

  @Input()
  public user?: User

  public items: Array<any> = [];
  public drawerExpanded = false;
  public drawerItems: Array<any> = [];

  @Input('menuItem')
  set menuItems(_menuItems: Array<any>) {
    this.items = _menuItems;
    this.drawerItems = this.resetItems();
  }

  public profileNavRoutes: Array<any> = [
    {
      icon: "user",
      svgIcon: userIcon,
      text: "My Profile",
      link: "/admin/me"
    },
    {
      icon: "logout",
      text: "Log Out",
      svgIcon: logoutIcon,
      link: "/admin/logout"
    },
  ];

  constructor(private router: Router) { }

  ngOnInit(): void {
  }

  public navigate(item: MenuItem) {
    this.router.navigateByUrl(item.link)
  }

  public onSelect(ev: DrawerSelectEvent): void {
    console.log("EVent >> "+ev);
    const currentItem = ev.item;
    const title = ev.item.title;
    // console.log('CurrentItem===>', JSON.stringify(currentItem));
    if (!currentItem.parent) {
      console.log('redirect===>', ev.item.link);
      this.router.navigateByUrl(ev.item.link)
      return;
    }

    // this.selected = title;
    const current = ev.item.id;

    if (this.expandedIndices.indexOf(current) >= 0) {
      this.expandedIndices = this.expandedIndices.filter(
          (id) => id !== current
      );
    } else {
      this.expandedIndices.push(current);
    }

    const newItems = this.resetItems();

    const index = newItems.findIndex((i) => i.title === title);
    newItems[index].selected = true;

    if (!currentItem.expanded) {
      newItems[index].expanded = true;
      this.addChildren(newItems, index, newItems[index].children);
    }

    this.drawerItems = newItems;
    // console.log("---DrawerMenuItems-->", JSON.stringify(this.drawerItems));
  }

  private addChildren(arr: Array<any>, index: number, children: Array<any>) {
    arr.splice(index + 1, 0, ...children);
  }

  private resetItems(): Array<any> {
    const arr: Array<any> = [];
    this.items.forEach((item) => {
      arr.push(Object.assign({}, item));
    });
    console.log(arr);
    return arr;
  }

  public menuToggleResize() {
    this.isMenuToggle = !this.isMenuToggle;
  }
}
