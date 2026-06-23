import { IconComponent } from '../../../shared/icon/icon.component';
import { Component, inject, OnInit } from '@angular/core';
import { DownloadedModel } from '../../../core/models/model.interface';
import { UserLibraryService } from '../../../core/services/user-library.service';
import { ToastService } from '../../../core/services/toast.service';
import { DownloadLibraryItemComponent } from '../download-library-item/download-library-item.component';

@Component({
  selector: 'app-user-profile-page',
  standalone: true,
  imports: [IconComponent, DownloadLibraryItemComponent],
  templateUrl: './user-profile-page.component.html',
})
export class UserProfilePageComponent implements OnInit {
  private readonly libraryService = inject(UserLibraryService);
  private readonly toast = inject(ToastService);

  library: DownloadedModel[] = [];
  loading = true;

  ngOnInit(): void {
    this.libraryService.loadLibrary().subscribe({
      next: (library) => {
        this.library = library;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      },
    });
  }

  onDownload(title: string): void {
    this.toast.show(`Iniciando download seguro: ${title}...`, 'success');
    setTimeout(() => this.toast.show('Download concluído com sucesso!', 'success'), 1000);
  }
}
