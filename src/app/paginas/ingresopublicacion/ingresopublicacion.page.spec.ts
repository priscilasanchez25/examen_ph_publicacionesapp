import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IngresopublicacionPage } from './ingresopublicacion.page';

describe('IngresopublicacionPage', () => {
  let component: IngresopublicacionPage;
  let fixture: ComponentFixture<IngresopublicacionPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(IngresopublicacionPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
