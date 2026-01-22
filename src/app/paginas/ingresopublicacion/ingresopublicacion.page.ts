import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { NuevoavisoComponent } from "src/app/componentes/nuevoaviso/nuevoaviso.component";
import { Aviso } from 'src/app/modelo/aviso';
import { DbService } from 'src/app/servicios/db.service';
import { AvisosService } from 'src/app/servicios/avisos.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-ingresopublicacion',
  templateUrl: './ingresopublicacion.page.html',
  styleUrls: ['./ingresopublicacion.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, NuevoavisoComponent]
})
export class IngresopublicacionPage implements OnInit {

  constructor(private dbService: DbService, private avisoService: AvisosService,  private router: Router) { }

  ngOnInit() {
    this.dbService.iniciarPlugin()
  }

  onAvisoCreado(aviso: Aviso) {
    console.log("Responde al evento de creación de nuevo aviso..")
    this.avisoService.agregar(aviso)
      this.router.navigate(['/gestionpublicaciones']);


  }

}
