import { IconComponent } from '../../../shared/icon/icon.component';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-hero-banner',
  standalone: true,
  imports: [IconComponent, RouterLink],
  templateUrl: './hero-banner.component.html',
})
export class HeroBannerComponent {}
