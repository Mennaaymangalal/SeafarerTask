import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, ViewChild, AfterViewInit, OnDestroy } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatMenuModule } from '@angular/material/menu';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatDividerModule } from '@angular/material/divider';
import { RouterOutlet } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Subject, takeUntil } from 'rxjs';

import { ToggleModal } from '../../components/toggle-modal/toggle-modal';
import { DisplayColumns } from '../../components/display-columns/display-columns';
import { IApi } from '../../model/iapi';

import { SmallBus } from '../../services/small-bus';
import { GetAllSeaFarersService } from '../../services/get-all-sea-farers';

type ColKey = keyof IApi | 'actions';
interface ColDef { key: ColKey; label: string; visible: boolean; locked?: boolean; }

@Component({
  selector: 'app-sea-farers',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatMenuModule,
    MatCheckboxModule,
    MatButtonModule,
    MatDividerModule,
    ToggleModal,
    RouterOutlet,
    DisplayColumns,
    MatFormFieldModule,
    MatInputModule,
  ],
  templateUrl: './sea-farers.html',
  styleUrls: ['./sea-farers.css']
})
export class SeaFarers implements OnInit, AfterViewInit, OnDestroy {
  showFilters = false;
  tableHeight = 520;

  trackByKey = (_: number, c: { key: string }) => c.key;

  allColumns: ColDef[] = [
    { key: 'EmployeeCode', label: 'EMP ID',        visible: true },
    { key: 'EmployeeName', label: 'Name',          visible: true },
    { key: 'Mobile',       label: 'Mobile',        visible: true },
    { key: 'Email',        label: 'Email',         visible: true },
    { key: 'Age',          label: 'Age',           visible: true },
    { key: 'Salary',       label: 'Salary',        visible: true },
    { key: 'Nationality',  label: 'Nationality',   visible: true },
    { key: 'BirthPlace',   label: 'Birth Place',   visible: true },
    { key: 'BirthDate',    label: 'Date of Birth', visible: true },
    { key: 'JobName',      label: 'Rank',          visible: true },
    { key: 'NationalId',   label: 'Passport',      visible: true },
    { key: 'actions',      label: 'Actions',       visible: true, locked: true },
  ];
  displayedColumns: ColKey[] = [];

  allData: IApi[] = [];
  dataSource = new MatTableDataSource<IApi>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  private api = inject(GetAllSeaFarersService);
  private bus = inject(SmallBus);
  private destroy$ = new Subject<void>();

  ngOnInit() {
    this.updateDisplayedColumns();
    this.getAllSeaFarers();

    // table refresh on successful save
    this.bus.seafarerSaved$
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.getAllSeaFarers());
      
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;

    this.dataSource.filterPredicate = (data: any, filter: string) => {
      const term = filter.trim().toLowerCase();
      if (!term) return true;
      return Object.keys(data ?? {}).some(k =>
        String(data[k] ?? '').toLowerCase().includes(term)
      );
    };
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  getAllSeaFarers() {
    this.api.getAll().subscribe({
      next: (res) => {
        this.allData = res?.Data || [];
        this.dataSource.data = this.allData;
      },
      error: (err) => {
        console.error('API error:', err);
        alert(err?.error?.error_description || err?.message || 'Failed to load seafarers');
      },
    });
  }

  applyFilter(event: Event) {
    const value = (event.target as HTMLInputElement).value || '';
    this.dataSource.filter = value.trim().toLowerCase();
    this.dataSource.paginator?.firstPage();
  }

  onColumnsChange(cols: { key: string; label: string; visible: boolean; locked?: boolean }[]) {
    this.allColumns = cols.map(c => c.locked ? { ...c, visible: true } : c) as ColDef[];
    this.updateDisplayedColumns();
  }

  private updateDisplayedColumns() {
    this.displayedColumns = this.allColumns.filter(c => c.visible).map(c => c.key);
    if (!this.displayedColumns.includes('actions')) this.displayedColumns.push('actions');
  }

  onEdit(row: IApi)  { console.log('Edit', row); }
  onDelete(row: IApi){ console.log('Delete', row); }
}


