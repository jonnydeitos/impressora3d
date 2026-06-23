import { IconComponent } from '../../../shared/icon/icon.component';
import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { StlModel } from '../../../core/models/model.interface';
import { ModelsService } from '../../../core/services/models.service';
import { CartService } from '../../../core/services/cart.service';
import { ToastService } from '../../../core/services/toast.service';
import { ModelViewer3dComponent } from '../model-viewer-3d/model-viewer-3d.component';
import { ImageGalleryComponent } from '../image-gallery/image-gallery.component';
import { ProductInfoPanelComponent } from '../product-info-panel/product-info-panel.component';

@Component({
  selector: 'app-product-detail-page',
  standalone: true,
  imports: [IconComponent,
    RouterLink,
    ModelViewer3dComponent,
    ImageGalleryComponent,
    ProductInfoPanelComponent,
  ],
  templateUrl: './product-detail-page.component.html',
})
export class ProductDetailPageComponent implements OnInit {
  @ViewChild('viewer') viewer?: ModelViewer3dComponent;

  private readonly route = inject(ActivatedRoute);
  private readonly modelsService = inject(ModelsService);
  private readonly cartService = inject(CartService);
  private readonly toast = inject(ToastService);

  model: StlModel | null = null;
  loading = true;
  rotationLabel = 'Pausar Giro';

  readonly materials = [
    { hex: '#10b981', name: 'Emerald Translucent' },
    { hex: '#ffd700', name: 'Gold Metal' },
    { hex: '#c0c0c0', name: 'Silver Metal' },
    { hex: '#ef4444', name: 'Red Matte' },
    { hex: '#3b82f6', name: 'Blue Glow' },
    { hex: '#1e293b', name: 'Carbon Black' },
  ];

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.modelsService.getById(id).subscribe({
      next: (model) => {
        this.model = model;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      },
    });
  }

  addToCart(): void {
    if (this.model) this.cartService.add(this.model);
  }

  buyNow(): void {
    if (this.model) this.cartService.buyNow(this.model);
  }

  changeMaterial(mat: { hex: string; name: string }): void {
    this.viewer?.changeMaterialColor(mat.hex);
    this.toast.show(`Material alterado para: ${mat.name}`);
  }

  resetView(): void {
    this.viewer?.resetCamera();
    this.toast.show('Visualização redefinida');
  }

  toggleRotation(): void {
    const active = this.viewer?.toggleRotation();
    this.rotationLabel = active ? 'Pausar Giro' : 'Girar Modelo';
  }
}
