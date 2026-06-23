import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { DownloadedModel } from '../models/model.interface';

@Injectable({ providedIn: 'root' })
export class UserLibraryService {
  private readonly http = inject(HttpClient);
  private readonly librarySubject = new BehaviorSubject<DownloadedModel[]>([]);

  readonly library$ = this.librarySubject.asObservable();

  loadLibrary(): Observable<DownloadedModel[]> {
    return this.http.get<DownloadedModel[]>('/api/user/library').pipe(
      tap((library) => this.librarySubject.next(library))
    );
  }

  setLibrary(library: DownloadedModel[]): void {
    this.librarySubject.next(library);
  }

  get count(): number {
    return this.librarySubject.value.length;
  }
}
