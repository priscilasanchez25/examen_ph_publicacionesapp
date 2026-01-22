import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FotoService } from 'src/app/servicios/foto.service';
import { IonicModule } from "@ionic/angular";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Aviso } from 'src/app/modelo/aviso';
import { AvisosService } from 'src/app/servicios/avisos.service';

@Component({
  selector: 'app-nuevoaviso',
  templateUrl: './nuevoaviso.component.html',
  styleUrls: ['./nuevoaviso.component.scss'],
  standalone: true,
  imports: [FormsModule, IonicModule, CommonModule],
})
export class NuevoavisoComponent implements OnInit {

  @Output() avisoCreado = new EventEmitter<Aviso>();
  
  aviso: Aviso = {titulo:"",descripcion:"", fotografia:"",id:0,fecha:""};
 
  constructor(private fotoService: FotoService, private avisoService: AvisosService) { }

  ngOnInit() { }

 async tomarFoto() {
  const foto = await this.fotoService.tomarFoto();
console.log(foto)
  if (foto) {
    this.aviso.fotografia = foto;
  }
}

  async onCrearAviso() {
    console.log("Emite evento de creacion de aviso")
      this.avisoCreado.emit(this.aviso);

  }

}
