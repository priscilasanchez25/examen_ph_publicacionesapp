import { Injectable } from '@angular/core';
import { DbService } from './db.service';
import { Aviso } from '../modelo/aviso';

@Injectable({
  providedIn: 'root'
})
export class AvisosService {

  constructor(
    private dbService:DbService
  ) { }

  async agregar(aviso:Aviso) {
    this.dbService.insertar(aviso)    
  }

  async getAvisos():Promise<Aviso[]> {
    return this.dbService.obtenerTodos()
  }
  
  async getProductosOrdenadosAlfabeticamente():Promise<Aviso[]> {
    const productos = await this.getAvisos()
    return productos?.sort((a,b) => a?.titulo?.localeCompare(b?.titulo))
  }
 

  async eliminar(aviso:Aviso) {
    if( aviso.id != undefined && aviso.id > 0 ) {
      await this.dbService.eliminar(aviso.id)
    }    
  }
}
