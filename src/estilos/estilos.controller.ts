import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { EstilosService } from './estilos.service';
@Controller('estilos')
export class EstilosController {
    constructor(private readonly service: EstilosService){}
    @Post()
    create(@Body() data){
        return this.service.create(data);
    }
    @Get()
    findAll(){
        return this.service.findAll();
    }
    @Get(':id')
    findOne(@Param('id')id:number){
        return this.service.findOne(id);
    }
}





