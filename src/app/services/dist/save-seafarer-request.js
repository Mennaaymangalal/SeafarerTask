"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.SeafarersService = void 0;
var core_1 = require("@angular/core");
var http_1 = require("@angular/common/http");
var SeafarersService = /** @class */ (function () {
    function SeafarersService(http) {
        this.http = http;
        // NEW BASE URL
        this.base = 'https://test.erppluscloud.com:4338/api/MarineServices';
    }
    SeafarersService.prototype.buildHeaders = function () {
        var _a, _b;
        var raw = ((_b = (_a = localStorage.getItem('access_token')) !== null && _a !== void 0 ? _a : localStorage.getItem('token')) !== null && _b !== void 0 ? _b : '').trim();
        var headers = new http_1.HttpHeaders({
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        });
        if (raw) {
            var auth = raw.toLowerCase().startsWith('bearer ') ? raw : "Bearer " + raw;
            headers = headers.set('Authorization', auth);
        }
        else {
            console.warn('SeafarersService: no access token found in localStorage.');
        }
        return headers;
    };
    /** POST: Save seafarer */
    SeafarersService.prototype.saveSeafarer = function (body) {
        // If your API strictly needs "=true", change to `?InCT=true`
        var url = this.base + "/SaveSeafarer?InCT";
        return this.http.post(url, body, { headers: this.buildHeaders() });
    };
    SeafarersService = __decorate([
        core_1.Injectable({ providedIn: 'root' })
    ], SeafarersService);
    return SeafarersService;
}());
exports.SeafarersService = SeafarersService;
