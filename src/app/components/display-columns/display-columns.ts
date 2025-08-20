import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface ColumnDef {
  key: string;
  label: string;
  visible: boolean;
  locked?: boolean; 
}

@Component({
  selector: 'app-display-columns',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './display-columns.html',
  styleUrls: ['./display-columns.css'],
})
export class DisplayColumns implements OnChanges {
  @Input() columns: ColumnDef[] = [];
  @Output() columnsChange = new EventEmitter<ColumnDef[]>();

  // working copy for the modal
  local: ColumnDef[] = [];
  search = '';

  ngOnChanges(_: SimpleChanges) {
    // defensive copy + boolean coercion (prevents TS2322 issues)
    this.local = this.columns.map(c => ({
      ...c,
      visible: !!c.visible,
      locked: !!c.locked,
    }));
  }

  get filtered(): ColumnDef[] {
    const q = this.search.trim().toLowerCase();
    if (!q) return this.local;
    return this.local.filter(c =>
      c.label.toLowerCase().includes(q) || c.key.toLowerCase().includes(q)
    );
  }

  toggleAll(flag: boolean) {
    this.local.forEach(c => { if (!c.locked) c.visible = flag; });
  }

  apply() {
    // ensure locked columns remain visible
    const out = this.local.map(c => (c.locked ? { ...c, visible: true } : { ...c }));
    this.columnsChange.emit(out);
  }

  trackByKey(_: number, c: ColumnDef) { return c.key; }
}
