import {CdkConnectedOverlay, CdkOverlayOrigin} from '@angular/cdk/overlay';
import {
  afterNextRender,
  ChangeDetectorRef,
  Component,
  Host,
  Optional,
  HostBinding,
  inject,
  input,
  OnDestroy,
  viewChild,
  ViewEncapsulation,
} from '@angular/core';
import {MatList, MatListItem, MatListOption, MatSelectionList} from '@angular/material/list';
import {MatMenu, MatMenuItem} from '@angular/material/menu';
import {NavigationEnd, Router, RouterLink, RouterLinkActive} from '@angular/router';

import {Menu} from '../common/const';
import {filter, Subject, takeUntil} from 'rxjs';
import {MatButton} from '@angular/material/button';
import {NgTemplateOutlet} from '@angular/common';
import {MatIcon} from '@angular/material/icon';

@Component({
  selector: 'gerandon-menu-item',
  templateUrl: './menu-item.component.html',
  styleUrl: './menu-item.component.scss',
  encapsulation: ViewEncapsulation.None,
  imports: [
    MatButton,
    RouterLink,
    CdkOverlayOrigin,
    CdkConnectedOverlay,
    NgTemplateOutlet,
    MatMenuItem,
    MatSelectionList,
    MatListOption,
    MatList,
    MatListItem,
    MatIcon,
    RouterLinkActive
  ]
})
export class MenuItemComponent implements OnDestroy {

  @HostBinding('class.gerandon-menu-item') public menuItemClass = true;
  public item = input.required<Menu>()
  protected overlayDir = viewChild(CdkConnectedOverlay);

  protected overlayOpen = false;
  private readonly destroy$ = new Subject<void>();

  constructor(@Host() @Optional() public parentMatMenu: MatMenu,
              protected readonly cdr: ChangeDetectorRef) {
    const router = inject(Router);
    afterNextRender(() => {
      router.events.pipe(
        takeUntil(this.destroy$),
        filter((event) => event instanceof NavigationEnd),
      ).subscribe(() => {
        this.overlayOpen = false;
      });
    });
  }

  openSelection(selectionList: MatSelectionList, item: Menu) {
    const option = selectionList.options.find((act) => act.value === item);
    if (option) {
      const isAlreadySelected = selectionList.selectedOptions.isSelected(option);
      if (isAlreadySelected) {
        selectionList.selectedOptions.deselect(option);
      } else {
        selectionList.selectedOptions.select(option);
      }
    }
    this.cdr.detectChanges();
    setTimeout(() => {
      this.overlayDir()!.overlayRef.updatePosition();
    });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
