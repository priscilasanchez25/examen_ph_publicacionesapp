import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GestionpublicacionesPage } from './gestionpublicaciones.page';

describe('GestionpublicacionesPage', () => {
  let component: GestionpublicacionesPage;
  let fixture: ComponentFixture<GestionpublicacionesPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(GestionpublicacionesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
