import { IconComponent } from '../../../shared/icon/icon.component';
import { Component, input, output } from '@angular/core';
import { DownloadedModel } from '../../../core/models/model.interface';

@Component({
  selector: 'app-download-library-item',
  standalone: true,
  imports: [IconComponent],
  templateUrl: './download-library-item.component.html',
})
export class DownloadLibraryItemComponent {
  readonly model = input.required<DownloadedModel>();
  readonly download = output<string>();
}
