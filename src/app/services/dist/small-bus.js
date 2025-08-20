"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.SmallBus = void 0;
// src/app/services/small-bus.ts
var core_1 = require("@angular/core");
var rxjs_1 = require("rxjs");
var SmallBus = /** @class */ (function () {
    function SmallBus() {
        this._seafarerSaved$ = new rxjs_1.Subject();
        /** Subscribe to be notified when a seafarer is saved successfully */
        this.seafarerSaved$ = this._seafarerSaved$.asObservable();
    }
    /** Call this after a successful save (you already do this in PersonalData) */
    SmallBus.prototype.announceSeafarerSaved = function () {
        this._seafarerSaved$.next();
    };
    SmallBus = __decorate([
        core_1.Injectable({ providedIn: 'root' })
    ], SmallBus);
    return SmallBus;
}());
exports.SmallBus = SmallBus;
