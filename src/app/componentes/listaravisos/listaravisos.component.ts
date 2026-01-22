import { Component, Input, OnInit } from '@angular/core';
import { Aviso } from 'src/app/modelo/aviso';
import { IonItem, IonList, IonButton, IonIcon, IonImg, IonGrid, IonRow, IonCol, IonHeader, IonModal, IonToolbar, IonTitle, IonContent } from "@ionic/angular/standalone";
import { CommonModule } from '@angular/common'
import { DbService } from 'src/app/servicios/db.service';
import { AvisosService } from 'src/app/servicios/avisos.service';
import { DatePipe } from '@angular/common';
import { NuevoavisoComponent } from "../nuevoaviso/nuevoaviso.component";


@Component({
  selector: 'app-listaravisos',
  templateUrl: './listaravisos.component.html',
  styleUrls: ['./listaravisos.component.scss'],
  standalone: true,
  imports: [IonList, IonButton, IonContent, IonTitle, IonToolbar, IonModal, IonHeader, IonCol, IonRow, IonGrid, IonImg, DatePipe, IonIcon, CommonModule, IonItem],
})
export class ListaravisosComponent implements OnInit {

  @Input() avisos: Aviso[] = [];

  isModalOpen = false;

  avisoSeleccionado: any = null;



  constructor(private dbService: DbService,
    private avisosService: AvisosService,) { }

  abrirModal(aviso: any) {
    this.avisoSeleccionado = aviso;
    this.isModalOpen = true;
  }

  cerrarModal() {
    this.isModalOpen = false;
    this.avisoSeleccionado = null;
  }

  async ngOnInit() {
   
  }

  async actualizar() {
    console.log("actualizando listado de avisos...")
    this.avisos = await this.avisosService.getAvisos()
  }

  async borrarAviso(aviso: Aviso) {
    console.log("Borrar aviso...", aviso)
    await this.avisosService.eliminar(aviso)
    this.avisos = await this.avisosService.getAvisos()
    this.cerrarModal();
  }



}
