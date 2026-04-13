import { Injectable } from '@nestjs/common';

@Injectable()
export class FilmesService
{
    private filmes: any[] = [];
    
    create(data) {
        this.filmes.push(data);
        return data;
    }
    findAll(){
        return this.filmes
    }
    
    findOne(id: number){
        return this.filmes.find(f => f.id == id);
    }
    findByName(nome: string){
        return this.filmes.filter(f => f.nome.includes(nome));
    }
    update(id: number, data){
     const filme = this.findOne(id);
     Object.assign(filme, data);
     return filme;
    }
    remove(id: number){
        this.filmes = this.filmes.filter(f => f.id != id);
    }

}




