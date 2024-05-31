import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { RrhhService } from '../../../core/services/rrhh.service';  // Asegúrate de tener este servicio

@Component({
  selector: 'app-rrhh-departamento',
  templateUrl: './rrhh-departamento.component.html',
  styleUrls: ['./rrhh-departamento.component.scss']
})
export class RrhhDepartamentoComponent implements OnInit {
  departmentForm!: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private toastr: ToastrService,
    private rrhhService: RrhhService
  ) {
    this.departmentForm = this.formBuilder.group({
      nombre: ['', [Validators.required, Validators.minLength(2)]],
      descripcion: ['', [Validators.required, Validators.minLength(5)]]
    });
  }

  ngOnInit(): void {}

  onSubmit() {
    if (this.departmentForm.valid) {
      this.rrhhService.createDepartment(this.departmentForm.value)
        .then(response => {
          console.log(response);
          this.toastr.success('¡Departamento creado correctamente!', 'Éxito');
          this.router.navigate(['/inicio']);
        })
        .catch(error => {
          console.log(error);
          this.toastr.error('Ocurrió un error al crear el departamento.', 'Error');
        });
    } else {
      this.toastr.error('Por favor, completa el formulario correctamente.', 'Error');
    }
  }
}
