import { IconComponent } from '../../../shared/icon/icon.component';
import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-image-gallery',
  standalone: true,
  imports: [IconComponent],
  templateUrl: './image-gallery.component.html',
})
export class ImageGalleryComponent {
  readonly primary = input('', { alias: 'image' });
  readonly secondaryInput = input('');

  readonly secondary = computed(() => this.secondaryInput() || this.primary());
}
