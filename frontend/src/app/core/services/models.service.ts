import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CreateModelPayload, ModelFilters, StlModel } from '../models/model.interface';

@Injectable({ providedIn: 'root' })
export class ModelsService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/api/models';

  getModels(filters: Partial<ModelFilters> = {}): Observable<StlModel[]> {
    let params = new HttpParams();
    if (filters.category) params = params.set('category', filters.category);
    if (filters.printer) params = params.set('printer', filters.printer);
    if (filters.search) params = params.set('search', filters.search);
    if (filters.featured) params = params.set('featured', 'true');
    if (filters.sort) params = params.set('sort', filters.sort);
    if (filters.supports && filters.supports !== 'todas') params = params.set('supports', filters.supports);
    return this.http.get<StlModel[]>(this.baseUrl, { params });
  }

  getById(id: number): Observable<StlModel> {
    return this.http.get<StlModel>(`${this.baseUrl}/${id}`);
  }

  createModel(payload: CreateModelPayload): Observable<StlModel> {
    return this.http.post<StlModel>(this.baseUrl, payload);
  }
}
