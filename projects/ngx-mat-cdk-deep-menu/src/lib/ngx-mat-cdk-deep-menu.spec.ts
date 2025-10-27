import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NgxMatCdkDeepMenu } from './ngx-mat-cdk-deep-menu';

describe('NgxMatCdkDeepMenu', () => {
  let component: NgxMatCdkDeepMenu;
  let fixture: ComponentFixture<NgxMatCdkDeepMenu>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgxMatCdkDeepMenu]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NgxMatCdkDeepMenu);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
