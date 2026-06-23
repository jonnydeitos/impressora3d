export type ModelCategory = 'figures' | 'cosplay' | 'functional' | 'articulated';

export interface StlModel {
  id: number;
  title: string;
  creator: string;
  price: number;
  rating: string;
  downloads: string;
  category: ModelCategory;
  printer: string;
  supports: string;
  image: string;
  imageSecondary?: string;
  desc: string;
  infill: string;
  layers: string;
  license: string;
  meshColor: number;
  featured?: boolean;
}

export interface DownloadedModel {
  id: number;
  title: string;
  fileSize: string;
  format: string;
  date: string;
  image: string;
}

export interface ModelFilters {
  category: string;
  printer: string;
  search: string;
  featured?: boolean;
  sort?: string;
  supports?: string;
}

export interface CreateModelPayload {
  title: string;
  category: ModelCategory;
  price: number;
  printer: string;
  supports: string;
  desc: string;
}

export type ToastType = 'info' | 'success' | 'warning';

export interface ToastMessage {
  id: number;
  message: string;
  type: ToastType;
}
