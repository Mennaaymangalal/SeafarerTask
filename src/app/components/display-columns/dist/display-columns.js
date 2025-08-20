"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.DisplayColumns = void 0;
var common_1 = require("@angular/common");
var core_1 = require("@angular/core");
var forms_1 = require("@angular/forms");
var DisplayColumns = /** @class */ (function () {
    function DisplayColumns() {
        this.columns = [];
        this.columnsChange = new core_1.EventEmitter();
        // working copy for the modal
        this.local = [];
        this.search = '';
    }
    DisplayColumns.prototype.ngOnChanges = function (_) {
        // defensive copy + boolean coercion (prevents TS2322 issues)
        this.local = this.columns.map(function (c) { return (__assign(__assign({}, c), { visible: !!c.visible, locked: !!c.locked })); });
    };
    Object.defineProperty(DisplayColumns.prototype, "filtered", {
        get: function () {
            var q = this.search.trim().toLowerCase();
            if (!q)
                return this.local;
            return this.local.filter(function (c) {
                return c.label.toLowerCase().includes(q) || c.key.toLowerCase().includes(q);
            });
        },
        enumerable: false,
        configurable: true
    });
    DisplayColumns.prototype.toggleAll = function (flag) {
        this.local.forEach(function (c) { if (!c.locked)
            c.visible = flag; });
    };
    DisplayColumns.prototype.apply = function () {
        // ensure locked columns remain visible
        var out = this.local.map(function (c) { return (c.locked ? __assign(__assign({}, c), { visible: true }) : __assign({}, c)); });
        this.columnsChange.emit(out);
    };
    DisplayColumns.prototype.trackByKey = function (_, c) { return c.key; };
    __decorate([
        core_1.Input()
    ], DisplayColumns.prototype, "columns");
    __decorate([
        core_1.Output()
    ], DisplayColumns.prototype, "columnsChange");
    DisplayColumns = __decorate([
        core_1.Component({
            selector: 'app-display-columns',
            standalone: true,
            imports: [common_1.CommonModule, forms_1.FormsModule],
            templateUrl: './display-columns.html',
            styleUrls: ['./display-columns.css']
        })
    ], DisplayColumns);
    return DisplayColumns;
}());
exports.DisplayColumns = DisplayColumns;
