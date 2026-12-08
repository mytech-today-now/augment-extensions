import { computed, Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SelectionState {
  private readonly selectedIdsState = signal<ReadonlySet<string>>(new Set());

  readonly selectedIds = this.selectedIdsState.asReadonly();
  readonly selectedCount = computed(() => this.selectedIdsState().size);

  setSelected(id: string, selected: boolean): void {
    this.selectedIdsState.update(current => {
      const next = new Set(current);
      if (selected) {
        next.add(id);
      } else {
        next.delete(id);
      }
      return next;
    });
  }
}
