// src/app/components/toggle-modal/toggle-modal.ts
import { Component, ViewChild, OnDestroy, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { SmallBus } from '../../services/small-bus';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-toggle-modal',
  standalone: true,
  imports: [RouterOutlet, RouterLinkActive, RouterLink],
  templateUrl: './toggle-modal.html',
})
export class ToggleModal implements OnInit, OnDestroy {
  @ViewChild('childOutlet', { read: RouterOutlet }) outlet!: RouterOutlet;
  private destroy$ = new Subject<void>();

  constructor(private bus: SmallBus) {}

  ngOnInit() {
    this.bus.seafarerSaved$
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.closeModal());
  }

  ngOnDestroy() { this.destroy$.next(); this.destroy$.complete(); }

  saveFromModal() {
    const comp = this.outlet?.component as Partial<{ onSubmit: () => void }>;
    comp?.onSubmit?.();
  }

  private closeModal() {
    const el = document.getElementById('exampleModal');
    if (!el) return;

    const bs = (window as any).bootstrap;
    try {
      const inst = bs?.Modal?.getInstance(el) || (bs ? new bs.Modal(el) : null);
      inst?.hide?.();
    } catch {}

    // fallback (works even if bootstrap JS is not loaded)
    setTimeout(() => {
      el.classList.remove('show');
      el.setAttribute('aria-hidden', 'true');
      (el as HTMLElement).style.display = 'none';
      document.body.classList.remove('modal-open');
      document.querySelectorAll('.modal-backdrop').forEach(b => b.remove());
    }, 150);
  }
}

