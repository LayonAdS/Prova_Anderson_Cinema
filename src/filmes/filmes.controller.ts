import { Controller, Get, Post, Body, Param, Delete, Put, Query } from '@nestjs/common';
import { FilmesService } from './filmes.service';



@Controller('filmes')
export class FilmesController {
    constructor(private readonly service: FilmesService){}
        @Post()
        create(@Body() data){
            return this.service.create(data);
        }
        @Get()
        findAll(){
            return this.service.findAll();
        }
        @Get('buscar')
        findByName(@Query('nome') nome: string){
            return this.service.findByName(nome);
        }
        @Get(':id')
        findOne(@Param('id')id: number){
            return this.service.findOne(id);
        }
        @Put(':id')
        update(@Param('id') id: number, @Body() data){
            return this.service.update(id, data);
        }
        @Delete(':id')
        remove(@Param('id')id:number){
            return this.service.remove(id);
        }
    
}



