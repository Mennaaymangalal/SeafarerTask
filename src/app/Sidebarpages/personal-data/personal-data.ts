// src/app/Sidebarpages/personal-data/personal-data.ts
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { SaveSeafarerBody } from '../../model/iapi';
import { SeafarersService } from '../../services/save-seafarer-request';
import { SmallBus } from '../../services/small-bus';

@Component({
  selector: 'app-personal-data',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './personal-data.html',
})
export class PersonalData {
  private fb  = inject(FormBuilder);
  private api = inject(SeafarersService);
  private bus = inject(SmallBus);

  saving = false;

  // demo lists – replace with your real data
  employees = [
    { id: 1, name: 'John Doe' },
    { id: 2, name: 'Jane Smith' },
    { id: 3, name: 'Michael Johnson' },
  ];
  sponsors = [
    { id: 5, name: 'John Doe' },
    { id: 6, name: 'Jane Smith' },
  ];

  form: FormGroup = this.fb.group({
    // REQUIRED by backend
    EmpId:             [null, Validators.required],
    PassPortIssueDate: [null, Validators.required],
    IDExpiryDate:      [null, Validators.required],
    VisaSponsorId:     [null, Validators.required],
    VisaIssueDate:     [null, Validators.required],
    VisaExpiryDate:    [null, Validators.required],

    // Optional
    Nationality:       [''],
    BirthDate:         [null],
    Age:               [{ value: null, disabled: true }],
    PlaceOfBirth:      [''],
    Religion:          [''],
    MaritalStatus:     [''],
    NameOfSpouse:      [''],
    NoOfChildren:      [null],
    BodyWeight:        [null],
    Height:            [null],
    NearestAirport:    [''],
    Remarks:           [''],
    JobName:           [''],
    VisaUAEIdNO:       [''],
    ResidenceNumber:   [''],
    SeamanBookNO:      [''],
  });

  constructor() {
    this.form.get('BirthDate')!.valueChanges.subscribe((d: string | null) => {
      this.form.get('Age')!.setValue(d ? this.calcAge(d) : null, { emitEvent: false });
    });
  }

  private calcAge(dateStr: string): number | null {
    const d = new Date(dateStr);
    if (Number.isNaN(d.getTime())) return null;
    const diff = Date.now() - d.getTime();
    return Math.max(0, new Date(diff).getUTCFullYear() - 1970);
  }

  private dateOrNull(v: any): string | null {
    if (!v) return null;
    if (typeof v === 'string') return v;                // 'YYYY-MM-DD'
    if (v instanceof Date) return v.toISOString().slice(0, 10);
    return null;
  }
  private dateWithMidnightOrNull(v: any): string | null {
    const d = this.dateOrNull(v);
    return d ? `${d}T00:00:00` : null;
  }

  // helpful while wiring things up
  private logAllValues(): void {
    console.log('--- FORM VALUES ---');
    Object.entries(this.form.getRawValue()).forEach(([k, val]) => console.log(`${k}:`, val));
  }

  public onSubmit(): void {
    if (this.saving) return;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      // optionally focus first invalid
      const firstInvalid = Object.keys(this.form.controls).find(k => this.form.get(k)?.invalid);
      if (firstInvalid) {
        const el = document.querySelector(`[formControlName="${firstInvalid}"]`) as HTMLElement | null;
        el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el?.focus?.();
      }
      this.logAllValues(); // shows what's still null
      return;
    }

    const v = this.form.getRawValue();
    const payload: SaveSeafarerBody = {
      entity: {
        EmpId: Number(v.EmpId),

        PassPortIssueDate: this.dateOrNull(v.PassPortIssueDate),
        IDExpiryDate:      this.dateOrNull(v.IDExpiryDate),
        VisaSponsorId:     Number(v.VisaSponsorId),
        VisaIssueDate:     this.dateWithMidnightOrNull(v.VisaIssueDate),
        VisaExpiryDate:    this.dateWithMidnightOrNull(v.VisaExpiryDate),

        SeamanBookNO:   v.SeamanBookNO || null,
        Remarks:        v.Remarks || null,
        NameOfSpouse:   v.NameOfSpouse || null,
        NoOfChildren:   v.NoOfChildren != null ? Number(v.NoOfChildren) : null,
        BodyWeight:     v.BodyWeight != null ? Number(v.BodyWeight) : null,
        Height:         v.Height != null ? Number(v.Height) : null,
        NearestAirport: v.NearestAirport || null,
        VisaUAEIdNO:    v.VisaUAEIdNO || null,
      }
    };

    this.saving = true;
    this.api.saveSeafarer(payload).subscribe({
      next: (res) => {
        this.saving = false;
        if (res?.Result) {
          // success → tell listeners, clear form
          this.bus.announceSeafarerSaved();
          this.form.reset();
        } else {
          alert(res?.ErrorMessage || 'Saved Failed');
        }
      },
      error: (err) => {
        this.saving = false;
        console.error('SaveSeafarer error', err);
        alert(err?.error?.error_description || err?.message || 'Saved Failed');
      },
    });
  }
}


