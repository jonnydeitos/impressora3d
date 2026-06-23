import { IconComponent } from '../../../shared/icon/icon.component';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ModelsService } from '../../../core/services/models.service';
import { ToastService } from '../../../core/services/toast.service';
import { ModelCategory } from '../../../core/models/model.interface';

@Component({
  selector: 'app-upload-form',
  standalone: true,
  imports: [IconComponent, ReactiveFormsModule, RouterLink],
  templateUrl: './upload-form.component.html',
})
export class UploadFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly modelsService = inject(ModelsService);
  private readonly toast = inject(ToastService);
  private readonly router = inject(Router);

  fileName = '';
  submitting = false;

  readonly form = this.fb.nonNullable.group({
    title: ['', Validators.required],
    category: ['figures' as ModelCategory, Validators.required],
    price: [0, [Validators.required, Validators.min(0)]],
    printer: ['FDM & SLA'],
    supports: ['Sem Suportes'],
    desc: ['', Validators.required],
  });

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.fileName = input.files?.[0]?.name ?? '';
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    this.submitting = true;
    this.modelsService.createModel(this.form.getRawValue()).subscribe({
      next: () => {
        this.toast.show('Seu modelo 3D foi publicado e já está no catálogo!', 'success');
        this.form.reset({
          title: '',
          category: 'figures',
          price: 0,
          printer: 'FDM & SLA',
          supports: 'Sem Suportes',
          desc: '',
        });
        this.fileName = '';
        this.submitting = false;
        this.router.navigate(['/catalog']);
      },
      error: () => {
        this.submitting = false;
        this.toast.show('Erro ao publicar modelo.', 'warning');
      },
    });
  }
}
