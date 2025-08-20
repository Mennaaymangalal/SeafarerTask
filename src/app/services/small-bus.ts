// src/app/services/small-bus.ts
import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SmallBus {
  private _seafarerSaved$ = new Subject<void>();

  /** Subscribe to be notified when a seafarer is saved successfully */
  readonly seafarerSaved$ = this._seafarerSaved$.asObservable();

  /** Call this after a successful save (you already do this in PersonalData) */
  announceSeafarerSaved(): void {
    this._seafarerSaved$.next();
  }
}
