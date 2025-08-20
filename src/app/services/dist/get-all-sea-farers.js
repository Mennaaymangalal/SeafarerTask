"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.GetAllSeaFarersService = void 0;
// src/app/services/get-all-sea-farers.service.ts
var http_1 = require("@angular/common/http");
var core_1 = require("@angular/core");
var GetAllSeaFarersService = /** @class */ (function () {
    function GetAllSeaFarersService(http) {
        this.http = http;
        // NEW BASE:
        this.base = 'https://test.erppluscloud.com:4338/api/MarineServices';
    }
    GetAllSeaFarersService.prototype.headers = function () {
        var _a, _b;
        var token = ((_b = (_a = localStorage.getItem('access_token')) !== null && _a !== void 0 ? _a : localStorage.getItem('token')) !== null && _b !== void 0 ? _b : '').trim();
        var headers = new http_1.HttpHeaders({ Accept: 'application/json' });
        if (token) {
            var auth = token.toLowerCase().startsWith('bearer ')
                ? token
                : "Bearer " + token;
            headers = headers.set('Authorization', auth);
        }
        return headers;
    };
    GetAllSeaFarersService.prototype.getAll = function () {
        // Use &InCT — if your API strictly needs '=true', change to `&InCT=true`
        var url = this.base + "/GetAllSeafarers?Direction=ltr&InCT";
        return this.http.get(url, { headers: this.headers() });
    };
    GetAllSeaFarersService = __decorate([
        core_1.Injectable({ providedIn: 'root' })
    ], GetAllSeaFarersService);
    return GetAllSeaFarersService;
}());
exports.GetAllSeaFarersService = GetAllSeaFarersService;
