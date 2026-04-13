import { Injectable } from '@nestjs/common';
import { estilos } from './estilos.entity';

@Injectable()
export class EstilosService 
{
    private estilos: estilos[] = [];

    create(data){
        this.estilos.push(data);
        return data;
    }
    findAll(){
        return this.estilos;
    }
    findOne(id: number){
        return this.estilos.find(e => e.estilo == id);
    }

}







