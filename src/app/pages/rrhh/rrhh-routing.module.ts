import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { RrhhDepartamentoComponent } from './rrhh-departamento/rrhh-departamento.component';


const rrhh: Routes = [
  {
    path: "",
    children: [
      {
        path: 'departamento',
        component: RrhhDepartamentoComponent
      }
    ]
  }
]

@NgModule({
  imports: [RouterModule.forChild(rrhh)],
  exports: [RouterModule],
})
export class rrhhRoutingModule {}
