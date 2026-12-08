import { Component, inject } from '@angular/core';
import type { Signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, debounceTime, distinctUntilChanged, map, of, startWith, switchMap } from 'rxjs';
import type { Observable } from 'rxjs';
import { CatalogApi } from './catalog-api.service';
import type { CatalogItem } from './catalog-api.service';

type SearchState =
  | { readonly kind: 'loading' }
  | { readonly kind: 'success'; readonly items: readonly CatalogItem[] }
  | { readonly kind: 'error'; readonly message: string };

const loading: SearchState = { kind: 'loading' };

@Component({
  selector: 'app-catalog-search',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './catalog-search.component.html',
})
export class CatalogSearchComponent {
  private readonly api = inject(CatalogApi);
  readonly query = new FormControl('', { nonNullable: true });

  private readonly state$: Observable<SearchState> = this.query.valueChanges.pipe(
    startWith(this.query.value),
    debounceTime(200),
    distinctUntilChanged(),
    switchMap(query => this.api.search(query).pipe(
      map(items => ({ kind: 'success', items }) as const),
      startWith(loading),
      catchError(() => of<SearchState>({
        kind: 'error',
        message: 'Search is unavailable. Try again shortly.',
      })),
    )),
  );

  readonly state: Signal<SearchState> = toSignal(this.state$, { initialValue: loading });
}
