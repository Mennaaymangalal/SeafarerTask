"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.ToggleModal = void 0;
// src/app/components/toggle-modal/toggle-modal.ts
var core_1 = require("@angular/core");
var router_1 = require("@angular/router");
var rxjs_1 = require("rxjs");
var ToggleModal = /** @class */ (function () {
    function ToggleModal(bus) {
        this.bus = bus;
        this.destroy$ = new rxjs_1.Subject();
    }
    ToggleModal.prototype.ngOnInit = function () {
        var _this = this;
        this.bus.seafarerSaved$
            .pipe(rxjs_1.takeUntil(this.destroy$))
            .subscribe(function () { return _this.closeModal(); });
    };
    ToggleModal.prototype.ngOnDestroy = function () { this.destroy$.next(); this.destroy$.complete(); };
    ToggleModal.prototype.saveFromModal = function () {
        var _a, _b;
        var comp = (_a = this.outlet) === null || _a === void 0 ? void 0 : _a.component;
        (_b = comp === null || comp === void 0 ? void 0 : comp.onSubmit) === null || _b === void 0 ? void 0 : _b.call(comp);
    };
    ToggleModal.prototype.closeModal = function () {
        var _a, _b;
        var el = document.getElementById('exampleModal');
        if (!el)
            return;
        var bs = window.bootstrap;
        try {
            var inst = ((_a = bs === null || bs === void 0 ? void 0 : bs.Modal) === null || _a === void 0 ? void 0 : _a.getInstance(el)) || (bs ? new bs.Modal(el) : null);
            (_b = inst === null || inst === void 0 ? void 0 : inst.hide) === null || _b === void 0 ? void 0 : _b.call(inst);
        }
        catch (_c) { }
        // fallback (works even if bootstrap JS is not loaded)
        setTimeout(function () {
            el.classList.remove('show');
            el.setAttribute('aria-hidden', 'true');
            el.style.display = 'none';
            document.body.classList.remove('modal-open');
            document.querySelectorAll('.modal-backdrop').forEach(function (b) { return b.remove(); });
        }, 150);
    };
    __decorate([
        core_1.ViewChild('childOutlet', { read: router_1.RouterOutlet })
    ], ToggleModal.prototype, "outlet");
    ToggleModal = __decorate([
        core_1.Component({
            selector: 'app-toggle-modal',
            standalone: true,
            imports: [router_1.RouterOutlet, router_1.RouterLinkActive, router_1.RouterLink],
            templateUrl: './toggle-modal.html'
        })
    ], ToggleModal);
    return ToggleModal;
}());
exports.ToggleModal = ToggleModal;
