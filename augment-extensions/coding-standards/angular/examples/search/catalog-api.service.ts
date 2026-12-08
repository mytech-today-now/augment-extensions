import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { map, Observable } from 'rxjs';

export interface CatalogItem {
  readonly id: string;
  readonly label: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function parseCatalogItems(value: unknown): readonly CatalogItem[] {
  if (!Array.isArray(value)) {
    throw new TypeError('Catalog response must be an array');
  }

  return value.map((item, index) => {
    if (!isRecord(item) || typeof item.id !== 'string' || typeof item.label !== 'string') {
      throw new TypeError(`Catalog item ${index} has an invalid shape`);
    }
    return { id: item.id, label: item.label };
  });
}

@Injectable({ providedIn: 'root' })
export class CatalogApi {
  private readonly http = inject(HttpClient);

  search(query: string): Observable<readonly CatalogItem[]> {
    const params = new HttpParams().set('q', query);
    return this.http.get<unknown>('/api/catalog', { params }).pipe(map(parseCatalogItems));
  }
}
