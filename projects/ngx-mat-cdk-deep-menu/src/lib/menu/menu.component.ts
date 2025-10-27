import { Component, input } from '@angular/core';
import { MenuItemComponent, Menu } from '@gerandon/ngx-mat-cdk-deep-menu/menu-item';

@Component({
  selector: 'gerandon-menu',
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.scss',
  imports: [
    MenuItemComponent
  ]
})
export class MenuComponent {

  readonly menuItems = input.required<Menu[]>();
}
