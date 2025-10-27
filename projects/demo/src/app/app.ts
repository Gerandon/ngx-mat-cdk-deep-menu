import { Component, signal } from '@angular/core';
import { MenuComponent } from '@gerandon/ngx-mat-cdk-deep-menu'
import {Menu} from '@gerandon/ngx-mat-cdk-deep-menu/menu-item';
import {MatToolbar} from '@angular/material/toolbar';

@Component({
  selector: 'app-root',
  imports: [
    MenuComponent,
    MatToolbar
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('demo');

  protected readonly menuItems: Menu[] = [
    {
      label: 'First menu',
      children: [
        {
          label: 'First menu - 1.0',
          children: [
            {
              label: 'First menu - 1.1'
            },
            {
              label: 'First menu - 1.2'
            },
            {
              label: 'First menu - 1.3'
            },
            {
              label: 'First menu - 1.4'
            },
            {
              label: 'First menu - 1.5'
            }
          ],
        },
        {
          label: 'First menu - 2.0',
          children: [
            {
              label: 'First menu - 2.1'
            },
            {
              label: 'First menu - 2.2'
            },
            {
              label: 'First menu - 2.3'
            },
            {
              label: 'First menu - 2.4'
            }
          ],
        }
      ],
    },
    {
      label: 'Second menu',
      children: [
        {
          label: 'Second menu - 1.0',
          children: [
            {
              label: 'Second menu - 1.1'
            }
          ],
        },
        {
          label: 'Second menu - 2.0',
          children: [
            {
              label: 'Second menu - 2.1'
            }
          ],
        }
      ],
    }
  ]
}
