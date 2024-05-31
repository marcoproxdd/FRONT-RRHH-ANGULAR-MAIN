import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RrhhDepartamentoComponent } from './rrhh-departamento/rrhh-departamento.component';
import { rrhhRoutingModule } from './/rrhh-routing.module';
import { SharedModule } from "../../shared/shared.module";



@NgModule({
    declarations: [
      RrhhDepartamentoComponent
    ],
    imports: [
        CommonModule, rrhhRoutingModule,
        SharedModule
    ]
})
export class RRHHModule { }
