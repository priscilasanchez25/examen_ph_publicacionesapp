import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { ListaravisosComponent } from "src/app/componentes/listaravisos/listaravisos.component";
import { RouterModule } from '@angular/router';
import { DbService } from 'src/app/servicios/db.service';
import { Aviso } from 'src/app/modelo/aviso';
import { AvisosService } from 'src/app/servicios/avisos.service';

@Component({
  selector: 'app-gestionpublicaciones',
  templateUrl: './gestionpublicaciones.page.html',
  styleUrls: ['./gestionpublicaciones.page.scss'],
  standalone: true,
  imports: [RouterModule, IonicModule, CommonModule, FormsModule, ListaravisosComponent]
})
export class GestionpublicacionesPage implements OnInit {
avisos: Aviso[] = [];
  constructor(private dbService:DbService, private avisoService:AvisosService) { }

  async ngOnInit() {
     console.log("ListaravisosComponent::ngOnInit - DbService::iniciarPlugin()")
    await this.dbService.iniciarPlugin()
   this.avisos = await this.avisoService.getAvisos()

  }
   async ionViewWillEnter() {
  this.avisos = await this.avisoService.getAvisos()  }

}
