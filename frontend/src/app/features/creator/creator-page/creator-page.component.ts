import { IconComponent } from '../../../shared/icon/icon.component';
import { Component } from '@angular/core';
import { UploadFormComponent } from '../upload-form/upload-form.component';

@Component({
  selector: 'app-creator-page',
  standalone: true,
  imports: [IconComponent, UploadFormComponent],
  templateUrl: './creator-page.component.html',
})
export class CreatorPageComponent {}
